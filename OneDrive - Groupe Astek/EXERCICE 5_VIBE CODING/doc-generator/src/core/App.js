import Header from '../components/Header.js';
// Import Dashboard dynamically in render to avoid circular dependencies if any, 
// but here we can import directly.
import Dashboard from '../components/Dashboard.js';

export default class App {
    static init() {
        this.appElement = document.getElementById('app');

        // Theme initialization
        const savedTheme = localStorage.getItem('vdocs_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);

        this.state = {
            view: 'dashboard',
            currentTemplate: null,
            formData: {},
            theme: savedTheme
        };

        // Handle global navigation
        window.navigate = (view, params = {}) => {
            this.state.view = view;
            this.state.params = params;
            this.render();
        };

        window.toggleTheme = () => {
            const newTheme = this.state.theme === 'dark' ? 'light' : 'dark';
            this.state.theme = newTheme;
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('vdocs_theme', newTheme);
            this.render();
        };

        this.render();
    }

    static render() {
        this.appElement.innerHTML = '';

        // Render Header
        const headerHTML = Header.render();

        // Determine Main Content
        let mainContentHTML = '';
        if (this.state.view === 'dashboard') {
            mainContentHTML = Dashboard.render();
        } else if (this.state.view === 'form') {
            // Lazy load Form component
            import(`../components/GeneratorForm.js`).then(module => {
                const GeneratorForm = module.default;
                const formContainer = document.createElement('main');
                formContainer.innerHTML = GeneratorForm.render(this.state.params);
                this.appElement.appendChild(formContainer);
                GeneratorForm.afterRender(this.state.params);
                lucide.createIcons();
            });
            // We return early for async rendering, but header needs to be there.
        }

        // Synchronous rendering for Header and Dashboard
        if (this.state.view !== 'form') {
            this.appElement.innerHTML = headerHTML + mainContentHTML;
            lucide.createIcons();
        } else {
            // For form view, we prepend header
            this.appElement.innerHTML = headerHTML;
        }
    }
}
