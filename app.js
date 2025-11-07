document.addEventListener('alpine:init', () => {
    Alpine.store('theme', {
        toggle() {
            const documentElement = document.documentElement;

            let activeTheme = documentElement.getAttribute('data-theme');
            let updatedTheme = (activeTheme === 'light') ? 'dark' : 'light';

            documentElement.setAttribute('data-theme', updatedTheme);
            localStorage.setItem('theme', updatedTheme);
        }
    });
});
