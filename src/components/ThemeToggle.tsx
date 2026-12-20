"use client"; // needs the browser: a click and localStorage

export default function ThemeToggle() {
  function changeTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  // Both icons are always there and CSS shows the right one. So the server
  // doesn't need to know the theme (it can't: it has no localStorage)
  return (
    <button
      type="button"
      onClick={changeTheme}
      aria-label="Change between light and dark mode"
      className="grid size-11 shrink-0 place-items-center rounded-full text-xl hover:bg-pitch-700 focus-visible:ring-2 focus-visible:ring-lime focus-visible:outline-hidden"
    >
      <span className="dark:hidden" aria-hidden="true">🌙</span>
      <span className="hidden dark:inline" aria-hidden="true">☀️</span>
    </button>
  );
}
