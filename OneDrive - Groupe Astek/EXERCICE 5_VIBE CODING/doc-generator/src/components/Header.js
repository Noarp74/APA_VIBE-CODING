export default class Header {
  static render() {
    return `
      <header class="glass-panel animate-slide-up" style="margin-bottom: 2rem; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div style="background: var(--primary); width: 40px; height: 40px; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px var(--primary);">
            <i data-lucide="file-text" style="color: white;"></i>
          </div>
          <div>
            <h1 class="title-gradient" style="font-size: 1.5rem; margin: 0;">VibeDocs</h1>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">Générateur de Documents Premium</p>
          </div>
        </div>
        
        <nav style="display: flex; gap: 1rem; align-items: center;">
          <button class="glass-button secondary" onclick="window.toggleTheme()" title="Changer le thème">
            <i data-lucide="${document.documentElement.getAttribute('data-theme') === 'light' ? 'moon' : 'sun'}"></i>
          </button>
          <button class="glass-button secondary" onclick="window.navigate('dashboard')">
            <i data-lucide="layout-grid"></i> Dashboard
          </button>
          <div style="display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; border-radius: 20px; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border);">
            <img src="https://ui-avatars.com/api/?name=Arnaud+Palatchi&background=random" style="width: 24px; height: 24px; border-radius: 50%;">
            <span style="font-size: 0.9rem;">Arnaud Palatchi</span>
          </div>
        </nav>
      </header>
    `;
  }
}
