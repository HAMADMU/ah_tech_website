"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";
const STORAGE_KEY = "ah-theme";

/**
 * Automatic theme: light between sunrise and sunset, dark otherwise.
 * Sun times are calculated in the browser (NOAA solar formula) for the studio's
 * location in Manchester, so no location permission or network request is needed.
 *
 * A manual choice from the toggle is respected until the next sunrise or sunset,
 * after which the site goes back to following the sun.
 */
const LAT = 53.48;
const LNG = -2.24;

function sunTimes(date: Date, lat: number, lng: number): [number, number] | null {
  const rad = Math.PI / 180;
  const day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const n = Math.round(day / 864e5 - 10957.5); // days since J2000.0
  const J = n - lng / 360;
  const M = (357.5291 + 0.98560028 * J) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 180 + 102.9372) % 360;
  const transit = 2451545 + J + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.44 * rad));
  const cosH = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
  if (cosH < -1 || cosH > 1) return null; // polar day / night
  const H = Math.acos(cosH) / rad / 360;
  const toMs = (jd: number) => (jd - 2440587.5) * 864e5;
  return [toMs(transit - H), toMs(transit + H)];
}

function themeByTime(now: number): { theme: Theme; next: number } {
  const d = new Date(now);
  const today = sunTimes(d, LAT, LNG);
  if (!today) return { theme: "light", next: now + 36e5 };
  const [rise, set] = today;
  if (now < rise) return { theme: "dark", next: rise };
  if (now < set) return { theme: "light", next: set };
  const tomorrow = sunTimes(new Date(now + 864e5), LAT, LNG);
  return { theme: "dark", next: tomorrow ? tomorrow[0] : now + 36e5 };
}

/** Runs inline in <head> before paint, so there is no flash of the wrong theme. Mirrors sunTimes/themeByTime. */
export const themeScript = `(function(){try{
var r=Math.PI/180,LAT=${LAT},LNG=${LNG},now=Date.now();
function st(t){var d=new Date(t),day=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),n=Math.round(day/864e5-10957.5),J=n-LNG/360,M=(357.5291+0.98560028*J)%360,C=1.9148*Math.sin(M*r)+0.02*Math.sin(2*M*r)+0.0003*Math.sin(3*M*r),L=(M+C+180+102.9372)%360,tr=2451545+J+0.0053*Math.sin(M*r)-0.0069*Math.sin(2*L*r),dec=Math.asin(Math.sin(L*r)*Math.sin(23.44*r)),c=(Math.sin(-0.833*r)-Math.sin(LAT*r)*Math.sin(dec))/(Math.cos(LAT*r)*Math.cos(dec));if(c<-1||c>1)return null;var H=Math.acos(c)/r/360;return[(tr-H-2440587.5)*864e5,(tr+H-2440587.5)*864e5]}
var s=st(now),t=s&&now>=s[0]&&now<s[1]?"light":s?"dark":"light",o=null;
try{o=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"null")}catch(e){}
if(o&&(o.theme==="light"||o.theme==="dark")&&o.until>now)t=o.theme;
document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

type Ctx = { theme: Theme; setTheme: (t: Theme) => void; toggle: () => void };
const ThemeContext = createContext<Ctx | null>(null);

function readOverride(now: number): Theme | null {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (s && (s.theme === "light" || s.theme === "dark") && s.until > now) return s.theme;
  } catch {}
  return null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const timer = useRef<number | undefined>(undefined);

  const paint = useCallback((next: Theme, animate: boolean) => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") === next) {
      setThemeState(next);
      return;
    }
    if (animate) root.classList.add("theme-switching");
    root.setAttribute("data-theme", next);
    setThemeState(next);
    if (animate) window.setTimeout(() => root.classList.remove("theme-switching"), 500);
  }, []);

  // Apply the right theme now, then re-check at the next sunrise or sunset.
  const sync = useCallback(
    (animate: boolean) => {
      const now = Date.now();
      const auto = themeByTime(now);
      paint(readOverride(now) ?? auto.theme, animate);
      window.clearTimeout(timer.current);
      // Cap the wait so sleeping laptops and long-open tabs still catch up.
      timer.current = window.setTimeout(() => sync(true), Math.min(Math.max(auto.next - now + 1000, 1000), 15 * 60e3));
    },
    [paint],
  );

  useEffect(() => {
    sync(false);
    const onVisible = () => document.visibilityState === "visible" && sync(true);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(timer.current);
    };
  }, [sync]);

  const setTheme = useCallback(
    (next: Theme) => {
      const now = Date.now();
      const auto = themeByTime(now);
      try {
        if (next === auto.theme) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: next, until: auto.next }));
      } catch {}
      paint(next, true);
    },
    [paint],
  );

  const toggle = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [setTheme, theme]);

  return <ThemeContext.Provider value={{ theme, setTheme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
