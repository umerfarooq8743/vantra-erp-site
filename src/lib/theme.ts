export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "vantra-theme";
export const SPLASH_SESSION_KEY = "vantra-splash";

/**
 * Runs in <head> before the first paint, inlined into every page, so it is
 * tiny and dependency-free:
 * 1. Theme: the stored choice, else the system preference (no flash).
 * 2. Intro splash: shown once per browser session, never with reduced motion;
 *    ends ~3 s after the page is parsed, on click, or on Escape.
 */
export const themeInitScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t}catch(e){d.dataset.theme="dark"}
var show=0;try{if(!sessionStorage.getItem("${SPLASH_SESSION_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("${SPLASH_SESSION_KEY}","1");show=1}}catch(e){}
if(!show)return;d.classList.add("splash");var done=0;function end(){if(done)return;done=1;d.classList.add("splash-out");setTimeout(function(){d.classList.remove("splash","splash-out")},700)}
function go(){setTimeout(end,3000)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();addEventListener("keydown",function(e){if(e.key==="Escape")end()});addEventListener("click",function(e){var x=e.target;if(x&&x.closest&&x.closest("[data-splash]"))end()})})();`;
