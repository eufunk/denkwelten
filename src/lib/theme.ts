/**
 * Hell-/Dunkel-Darstellung.
 *
 * Das aktive Theme steht als `data-theme` am <html>-Element. Ohne gespeicherte
 * Wahl folgt die Seite der Systemeinstellung. Das Inline-Skript läuft vor dem
 * ersten Rendern und verhindert so ein Aufblitzen des falschen Themes.
 */

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "denkwelten-theme";

export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
