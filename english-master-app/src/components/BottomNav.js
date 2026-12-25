import { Home, PenLine, BarChart3 } from 'lucide';
import { createIcon } from '../utils/icons.js';

const TABS = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'exercises', label: 'Exercices', icon: PenLine },
  { id: 'progress', label: 'Progrès', icon: BarChart3 }
];

export function renderBottomNav(activeTab, onSelect, animateEntrance = false) {
  const nav = document.createElement('nav');
  nav.className = `bottom-nav${animateEntrance ? ' bottom-nav--enter' : ''}`;
  nav.setAttribute('aria-label', 'Navigation principale');

  TABS.forEach((tab) => {
    const isActive = activeTab === tab.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `bottom-nav__item${isActive ? ' is-active' : ''}`;
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');

    const icon = createIcon(tab.icon, {
      size: 20,
      strokeWidth: isActive ? 2.2 : 1.8
    });

    const label = document.createElement('span');
    label.className = 'bottom-nav__label';
    label.textContent = tab.label;

    const dot = document.createElement('span');
    dot.className = 'bottom-nav__dot';
    dot.setAttribute('aria-hidden', 'true');

    btn.appendChild(icon);
    btn.appendChild(label);
    btn.appendChild(dot);
    btn.addEventListener('click', () => onSelect(tab.id));
    nav.appendChild(btn);
  });

  return nav;
}
