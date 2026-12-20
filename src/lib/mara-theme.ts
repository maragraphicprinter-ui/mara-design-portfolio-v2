/* MARA DESIGN — choix du thème : automatique (selon l’appareil), clair ou sombre. */
export type ThemeMode = "auto" | "light" | "dark";

export const themeModes: ThemeMode[] = ["auto", "light", "dark"];
export const themeIcons: Record<ThemeMode, string> = { auto: "◐", light: "☀", dark: "☾" };
export const themeLabels: Record<ThemeMode, string> = {
  auto: "Thème automatique (selon votre appareil)",
  light: "Thème clair",
  dark: "Thème sombre",
};

const KEY = "mara-theme";

export function readTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(KEY);
    return themeModes.find((mode) => mode === saved) ?? "auto";
  } catch {
    return "auto";
  }
}

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === "auto") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", mode);
}

export function saveTheme(mode: ThemeMode) {
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* stockage indisponible : le thème reste valable pour cette visite */
  }
}

export function nextTheme(mode: ThemeMode): ThemeMode {
  return themeModes[(themeModes.indexOf(mode) + 1) % themeModes.length] ?? "auto";
}
