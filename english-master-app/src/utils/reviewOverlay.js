const REVIEW_KEY = 'english_master_review_comments_v1';

function loadComments() {
  try {
    return JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveComments(comments) {
  localStorage.setItem(REVIEW_KEY, JSON.stringify(comments));
}

function mountAndroidPreviewFrame() {
  if (window.Capacitor?.isNativePlatform?.()) return;
  if (document.getElementById('rv-phone-shell')) return;

  const appEl = document.getElementById('app');
  if (!appEl) return;

  const shell = document.createElement('div');
  shell.id = 'rv-phone-shell';
  shell.className = 'rv-phone-shell';

  const statusBar = document.createElement('div');
  statusBar.className = 'rv-android-status';
  statusBar.innerHTML = `
    <span>18:24</span>
    <span class="rv-camera-hole" aria-hidden="true"></span>
    <span>5G · 92%</span>
  `;

  window.addEventListener('inges-header-mode', (e) => {
    statusBar.classList.toggle('is-hero', Boolean(e.detail?.isHero));
  });

  const screen = document.createElement('div');
  screen.className = 'rv-phone-screen';

  const gestureBar = document.createElement('div');
  gestureBar.className = 'rv-android-gesture';
  gestureBar.innerHTML = '<span class="rv-gesture-pill"></span>';

  appEl.parentNode.insertBefore(shell, appEl);
  screen.appendChild(appEl);
  shell.appendChild(statusBar);
  shell.appendChild(screen);
  shell.appendChild(gestureBar);
}

export function initReviewOverlay(getActiveTab) {
  if (document.getElementById('dev-review-root')) return;

  const style = document.createElement('style');
  style.textContent = `
    @media (min-width: 520px) {
      body {
        background: radial-gradient(circle at top, #1e293b 0%, #0f172a 100%) !important;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .rv-phone-shell {
        width: 392px;
        height: 812px;
        max-height: calc(100vh - 40px);
        background: #f4f6fb;
        border-radius: 38px;
        border: 10px solid #020617;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 2px #334155;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        position: relative;
      }
      .rv-android-status {
        height: 30px;
        background: #DFF0FC;
        color: #1E293B;
        font-size: 11px;
        font-weight: 600;
        padding: 0 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        user-select: none;
        transition: background 0.2s ease, color 0.2s ease;
      }
      .rv-android-status.is-hero {
        background: linear-gradient(90deg, #0487D2 0%, #62B3E3 100%);
        color: #FFFFFF;
      }
      .rv-camera-hole {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #020617;
        box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.15);
      }
      .rv-phone-screen {
        flex: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        position: relative;
        background: linear-gradient(180deg, #DFF0FC 0%, #ECF5FC 62%, #FDF7DF 100%);
      }
      .rv-phone-screen #app {
        height: 100%;
        flex: 1;
      }
      .rv-android-gesture {
        height: 18px;
        background: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .rv-gesture-pill {
        width: 108px;
        height: 4px;
        border-radius: 999px;
        background: #94a3b8;
      }
    }
    @media (max-width: 519px) {
      .rv-android-status, .rv-android-gesture { display: none; }
      #dev-review-root { top: auto !important; bottom: 82px !important; right: 12px !important; }
    }

    #dev-review-root {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 9999;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .rv-fab {
      background: #ffffff;
      color: #0f172a;
      border: 1px solid #cbd5e1;
      border-radius: 999px;
      padding: 9px 15px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 20px rgba(15, 23, 42, 0.3);
      display: flex;
      align-items: center;
      gap: 6px;
      margin-left: auto;
    }
    .rv-panel {
      margin-top: 8px;
      width: 320px;
      max-width: calc(100vw - 24px);
      max-height: 75vh;
      background: #fff;
      border: 1px solid #cbd5e1;
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.35);
      display: none;
      flex-direction: column;
      overflow: hidden;
    }
    .rv-panel.is-open { display: flex; }
    .rv-head {
      padding: 10px 12px;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .rv-body {
      padding: 10px 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .rv-textarea {
      width: 100%;
      min-height: 68px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px;
      font-size: 13px;
      resize: vertical;
      font-family: inherit;
    }
    .rv-actions { display: flex; gap: 6px; }
    .rv-btn {
      flex: 1;
      border: none;
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .rv-btn--primary { background: #1e3a8a; color: #fff; }
    .rv-btn--secondary { background: #e2e8f0; color: #0f172a; }
    .rv-btn--pick { background: #eff6ff; color: #1e3a8a; border: 1px dashed #2563eb; }
    .rv-btn--pick.is-picking { background: #2563eb; color: #fff; border-style: solid; }
    .rv-list { display: flex; flex-direction: column; gap: 8px; }
    .rv-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      color: #0f172a;
    }
    .rv-item-meta {
      display: flex;
      justify-content: space-between;
      color: #64748b;
      font-size: 11px;
      margin-bottom: 4px;
    }
    .rv-del {
      border: none;
      background: transparent;
      color: #dc2626;
      cursor: pointer;
      font-size: 11px;
      padding: 0;
    }
    .rv-target-tag {
      font-size: 11px;
      color: #1e3a8a;
      background: #eff6ff;
      padding: 3px 8px;
      border-radius: 6px;
    }
    .rv-highlight {
      outline: 2px solid #2563eb !important;
      outline-offset: 2px;
    }
  `;
  document.head.appendChild(style);

  mountAndroidPreviewFrame();

  const root = document.createElement('div');
  root.id = 'dev-review-root';
  root.innerHTML = `
    <button type="button" class="rv-fab" id="rv-toggle">Commentaires (<span id="rv-count">0</span>)</button>
    <div class="rv-panel" id="rv-panel">
      <div class="rv-head">
        <span>Notes de validation</span>
        <button type="button" id="rv-copy" class="rv-btn rv-btn--secondary" style="flex:0;padding:4px 8px;">Copier tout</button>
      </div>
      <div class="rv-body">
        <button type="button" id="rv-pick" class="rv-btn rv-btn--pick">🎯 Cibler un élément sur l'écran</button>
        <div id="rv-target" class="rv-target-tag" style="display:none;"></div>
        <textarea id="rv-input" class="rv-textarea" placeholder="Écrivez votre commentaire ici..."></textarea>
        <div class="rv-actions">
          <button type="button" id="rv-add" class="rv-btn rv-btn--primary">Ajouter</button>
          <button type="button" id="rv-clear" class="rv-btn rv-btn--secondary">Tout effacer</button>
        </div>
        <div id="rv-list" class="rv-list"></div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const panel = root.querySelector('#rv-panel');
  const countEl = root.querySelector('#rv-count');
  const listEl = root.querySelector('#rv-list');
  const inputEl = root.querySelector('#rv-input');
  const pickBtn = root.querySelector('#rv-pick');
  const targetEl = root.querySelector('#rv-target');
  const copyBtn = root.querySelector('#rv-copy');

  let picking = false;
  let pickedLabel = '';
  let lastHovered = null;

  function renderList() {
    const comments = loadComments();
    countEl.textContent = String(comments.length);
    listEl.innerHTML = comments.length === 0
      ? '<p style="margin:0;color:#64748b;font-size:12px;">Aucun commentaire pour le moment.</p>'
      : '';

    comments.forEach((c, idx) => {
      const item = document.createElement('div');
      item.className = 'rv-item';
      item.innerHTML = `
        <div class="rv-item-meta">
          <span><strong>${c.tab}</strong>${c.target ? ' · ' + c.target : ''}</span>
          <button type="button" class="rv-del" data-idx="${idx}">Supprimer</button>
        </div>
        <div>${c.text.replace(/</g, '&lt;')}</div>
      `;
      item.querySelector('.rv-del').addEventListener('click', () => {
        const next = loadComments();
        next.splice(idx, 1);
        saveComments(next);
        renderList();
      });
      listEl.appendChild(item);
    });
  }

  root.querySelector('#rv-toggle').addEventListener('click', () => {
    panel.classList.toggle('is-open');
  });

  pickBtn.addEventListener('click', () => {
    picking = !picking;
    pickBtn.classList.toggle('is-picking', picking);
    pickBtn.textContent = picking ? 'Cliquez sur un élément...' : "🎯 Cibler un élément sur l'écran";
  });

  document.addEventListener('mouseover', (e) => {
    if (!picking || root.contains(e.target)) return;
    if (lastHovered) lastHovered.classList.remove('rv-highlight');
    lastHovered = e.target;
    lastHovered.classList.add('rv-highlight');
  });

  document.addEventListener('click', (e) => {
    if (!picking || root.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    if (lastHovered) lastHovered.classList.remove('rv-highlight');
    picking = false;
    pickBtn.classList.remove('is-picking');
    pickBtn.textContent = "🎯 Cibler un élément sur l'écran";
    const text = (e.target.innerText || e.target.tagName).trim().slice(0, 40).replace(/\s+/g, ' ');
    pickedLabel = text;
    targetEl.textContent = `Cible : ${pickedLabel}`;
    targetEl.style.display = 'block';
    inputEl.focus();
  }, true);

  root.querySelector('#rv-add').addEventListener('click', () => {
    const text = inputEl.value.trim();
    if (!text) return;
    const comments = loadComments();
    comments.unshift({
      tab: getActiveTab(),
      target: pickedLabel,
      text,
      at: new Date().toLocaleTimeString()
    });
    saveComments(comments);
    inputEl.value = '';
    pickedLabel = '';
    targetEl.style.display = 'none';
    renderList();
  });

  root.querySelector('#rv-clear').addEventListener('click', () => {
    saveComments([]);
    renderList();
  });

  copyBtn.addEventListener('click', async () => {
    const comments = loadComments();
    const md = comments.map((c) => `- [${c.tab}${c.target ? ' > ' + c.target : ''}] ${c.text}`).join('\n');
    try {
      await navigator.clipboard.writeText(md || 'Aucun commentaire.');
      copyBtn.textContent = 'Copié !';
      setTimeout(() => { copyBtn.textContent = 'Copier tout'; }, 1500);
    } catch {
      alert(md || 'Aucun commentaire.');
    }
  });

  renderList();
}
