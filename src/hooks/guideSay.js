// Permite que cualquier sección haga comentar al personaje guía con una viñeta corta.
// GuideWalker escucha este evento; si no está montado, no pasa nada.
export const GUIDE_SAY_EVENT = 'guide:say';

export const guideSay = (text) => {
  window.dispatchEvent(new CustomEvent(GUIDE_SAY_EVENT, { detail: text }));
};
