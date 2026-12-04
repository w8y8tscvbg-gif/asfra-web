/** The entry intro plays once per visit. */
export const INTRO_KEY = "asfra-intro";

/** Runs before the first paint: marks the door page (no menu or footer behind it) and, on a fresh visit (and with motion allowed) the night curtain covers the door.
 *  If the page's JS has not started within 3 s, the door is shown without the intro. */
export const GATE_FLAG = `try{var d=document.documentElement;d.classList.add('on-gate');if(!sessionStorage.getItem('${INTRO_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('gate-intro');setTimeout(function(){if(!window.__gateReady)d.classList.remove('gate-intro')},3000)}}catch(e){}`;
