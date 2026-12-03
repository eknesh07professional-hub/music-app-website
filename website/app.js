/**
 * Music App Web Portal JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initCopyRepoUrl();
  loadLiveRegistry();
});

function initCopyRepoUrl() {
  const copyBtn = document.getElementById('copyRepoBtn');
  const repoUrlEl = document.getElementById('repoUrlText');

  if (copyBtn && repoUrlEl) {
    copyBtn.addEventListener('click', () => {
      const textToCopy = repoUrlEl.innerText.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Extension Repository URL copied to clipboard!');
      }).catch(() => {
        showToast('Failed to copy. Please select and copy manually.');
      });
    });
  }
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

async function loadLiveRegistry() {
  const container = document.getElementById('extensionsList');
  if (!container) return;

  try {
    const response = await fetch('./registry.json');
    if (!response.ok) return;
    const data = await response.json();

    if (data && Array.isArray(data.extensions)) {
      container.innerHTML = '';
      data.extensions.forEach(ext => {
        const item = document.createElement('div');
        item.className = 'ext-item';

        const tagsHtml = (ext.tags || []).map(t => `<span class="ext-tag">${t}</span>`).join('');

        item.innerHTML = `
          <div class="ext-meta">
            <div class="ext-title-box">
              <div class="ext-title">${ext.displayName || ext.name} <small style="color: var(--text-dim); font-size: 12px;">v${ext.version}</small></div>
              <div class="ext-desc">${ext.description}</div>
              <div style="margin-top: 6px;">${tagsHtml}</div>
            </div>
          </div>
          <a href="${ext.downloadUrl}" download class="btn btn-secondary" style="padding: 8px 16px; font-size: 13px;">
            Download JS
          </a>
        `;
        container.appendChild(item);
      });
    }
  } catch (err) {
    console.log('Using default static extensions list fallback', err);
  }
}
