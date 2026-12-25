import { createElement } from 'lucide';

/**
 * Crée une icône Lucide et retourne l'élément DOM (pour appendChild).
 */
export function createIcon(iconDef, { size = 20, strokeWidth = 2, className = '' } = {}) {
  const el = createElement(iconDef, {
    width: size,
    height: size,
    'stroke-width': strokeWidth,
    'aria-hidden': 'true'
  });
  if (className) {
    el.setAttribute('class', `${el.getAttribute('class') || ''} ${className}`.trim());
  }
  return el;
}

/**
 * Crée une icône Lucide et retourne l'élément DOM (alias de createIcon pour clarté).
 */
export function createIconEl(iconDef, { size = 20, strokeWidth = 2, className = '' } = {}) {
  return createIcon(iconDef, { size, strokeWidth, className });
}

/**
 * Crée une icône Lucide et retourne son HTML (outerHTML) pour insertion directe dans template littéral.
 */
export function createIconHtml(iconDef, { size = 20, strokeWidth = 2, className = '' } = {}) {
  const el = createElement(iconDef, {
    width: size,
    height: size,
    'stroke-width': strokeWidth,
    'aria-hidden': 'true'
  });
  if (className) {
    el.setAttribute('class', `${el.getAttribute('class') || ''} ${className}`.trim());
  }
  return el.outerHTML;
}
