import { createElement } from 'lucide';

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
