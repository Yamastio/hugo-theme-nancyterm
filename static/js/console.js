document.addEventListener('DOMContentLoaded', () => {
    const terminal = window.terminal;
    const state = document.getElementById('console-state');
    document.getElementById('console-location').textContent = '~' + window.siteShell.cwd;
    state.textContent = 'READY';
    document.querySelector('.command-actions').hidden = false;
    document.querySelectorAll('[data-command]').forEach(button => {
        button.addEventListener('click', () => {
            terminal.handleCommand(button.dataset.command);
        });
    });
    const toggle = document.getElementById('reading-toggle');
    const originalArticle = document.querySelector('.post-single')?.cloneNode(true);
    let consolePosition = 0;
    if (toggle) {
        toggle.hidden = false;
        toggle.addEventListener('click', () => {
            const output = document.getElementById('terminal-output');
            const entering = !document.body.classList.contains('reading-mode');
            if (entering) consolePosition = output.scrollTop;
            let article = document.querySelector('.post-single');
            if (!article && originalArticle) {
                article = originalArticle.cloneNode(true);
                output.prepend(article);
            }
            if (!article) return;
            const anchor = [...article.querySelectorAll('h1,h2,h3,p,pre,li')].find(node => node.getBoundingClientRect().bottom > output.getBoundingClientRect().top);
            const offset = anchor ? anchor.getBoundingClientRect().top - output.getBoundingClientRect().top : 0;
            document.body.classList.toggle('reading-mode', entering);
            toggle.setAttribute('aria-pressed', String(entering));
            toggle.textContent = entering ? 'Back to console' : 'Read mode';
            state.textContent = entering ? 'READ MODE' : 'READY';
            if (anchor) output.scrollTop += anchor.getBoundingClientRect().top - output.getBoundingClientRect().top - offset;
            else output.scrollTop = entering ? 0 : consolePosition;
        });
    }
    try {
        if (!sessionStorage.getItem('nancyterm-booted')) {
            document.body.classList.add('console-boot');
            sessionStorage.setItem('nancyterm-booted', '1');
        }
    } catch (_) { /* Optional animation state. */ }
    const viewport = window.visualViewport;
    const resize = () => document.documentElement.style.setProperty('--console-height', `${viewport ? viewport.height : window.innerHeight}px`);
    resize();
    (viewport || window).addEventListener('resize', resize);
});
