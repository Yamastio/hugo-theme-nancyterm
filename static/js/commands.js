// Commands navigate Hugo's generated URLs; user input is never executed as code.
(() => {
    const data = window.siteData;
    const pages = data.content || [];
    const sections = data.sections || [];
    const shell = window.NancyShell.create(data, window.location.pathname);
    window.siteShell = shell;
    const go = url => { window.location.href = url; };
    const query = args => args.join(' ').toLowerCase();
    const normalize = value => value.toLowerCase().replace(/^\/+|\/+$/g, '');
    const path = item => {
        const base = new URL(data.home, window.location.origin).pathname;
        const pathname = new URL(item.url, window.location.origin).pathname;
        return pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
    };
    const aliases = item => [item.title || item.name, path(item), '/' + path(item).replace(/^\/+/, ''), item.url,
        path(item).replace(/\/$/, '').split('/').pop()].filter(Boolean);
    window.completeArguments = (command, prefix) => {
        const items = command === 'ls' ? sections : command === 'cat' ? pages : [...sections, ...pages];
        if (!['ls', 'cd', 'cat'].includes(command)) return [];
        const candidates = items.map(item => aliases(item).find(alias => alias.toLowerCase().startsWith(prefix.toLowerCase()))).filter(Boolean);
        return [...new Set(candidates)].sort();
    };
    const matches = (args, full = false) => pages.filter(page =>
        [page.title, page.url, ...(page.tags || []), full ? page.text : '']
            .join(' ').toLowerCase().includes(query(args)));
    function list(items, term) {
        if (!items.length) return term.addOutput('No results found.', 'warning');
        const ul = document.createElement('ul');
        items.forEach(item => {
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = item.url;
            link.textContent = item.title || `${item.name}/`;
            li.append(link);
            ul.append(li);
        });
        term.addOutput(ul);
    }
    function pageCommand(name, term) {
        const page = pages.find(page => page.url.replace(/\/$/, '').split('/').pop() === name);
        if (page) go(page.url);
        else term.addOutput(`Page not found: ${name}`, 'error');
    }
    window.commands = {
        help: (_, term) => {
            const panel = document.createElement('section');
            panel.className = 'help-panel';
            panel.setAttribute('aria-label', 'Command reference');
            const node = (tag, text, parent, className) => {
                const element = document.createElement(tag);
                element.textContent = text;
                if (className) element.className = className;
                parent.append(element);
                return element;
            };
            node('p', 'NANCYTERM / MANUAL', panel, 'help-eyebrow');
            node('h2', 'Command reference', panel);
            node('p', 'Click an example to fill the prompt. Enter to run.', panel, 'help-intro');
            const groups = [
                ['01', 'Explore & navigate', [
                    ['ls [path]', 'List the contents of a directory. Omit the path for the current location.', 'ls /'],
                    ['cd <path or title>', 'Open a section or page. Supports quoted titles and relative paths.', 'cd "Contact"'],
                    ['cat <path or title>', 'Open an article or page by its path or exact title.', 'cat "About Me"'],
                    ['find <query> · grep <query>', 'Search titles, tags and article text. Both commands work the same way.', 'find terminal'],
                    ['home · back', 'Return home, or visit the previous browser page.', 'home'],
                    ['about · contact', 'Open the profile or contact page.', 'about']
                ]],
                ['02', 'Session & utilities', [
                    ['help', 'Show this command reference.', 'help'],
                    ['clear', 'Clear the terminal output.', 'clear'],
                    ['history', 'Show commands entered during this browser session.', 'history'],
                    ['pwd', 'Show the current page URL path.', 'pwd'],
                    ['whoami', 'Show the visitor identity for this website.', 'whoami'],
                    ['date', 'Show the current local date and time.', 'date'],
                    ['echo <text>', 'Print text locally. This does not send a message.', 'echo "Hello, NancyTerm!"']
                ]]
            ];
            groups.forEach(([number, title, entries]) => {
                const section = node('details', '', panel, 'help-group');
                section.open = number === '01';
                node('summary', `${title} · ${entries.length} commands`, section);
                const list = node('dl', '', section, 'help-command-list');
                entries.forEach(([syntax, description, example]) => {
                    const row = node('div', '', list, 'help-entry');
                    node('code', syntax, node('dt', '', row));
                    const details = node('dd', '', row);
                    row.title = description;
                    const button = node('button', `Try: ${example}`, details, 'help-example');
                    button.type = 'button';
                    button.setAttribute('aria-label', `Fill prompt with ${example}`);
                    button.addEventListener('click', () => {
                        term.closeCompletion();
                        term.input.value = example;
                        term.input.focus();
                        term.input.setSelectionRange(example.length, example.length);
                    });
                });
            });
            const guideDisclosure = node('details', '', panel, 'help-group');
            node('summary', 'Keyboard & path guide', guideDisclosure);
            const guides = node('div', '', guideDisclosure, 'help-guides');
            const shortcuts = node('section', '', guides);
            node('h3', 'Keyboard shortcuts', shortcuts);
            const keys = node('dl', '', shortcuts);
            [
                ['Tab / Shift+Tab', 'Complete input or cycle suggestions.'],
                ['↑ / ↓', 'Browse history, or move through open suggestions.'],
                ['Enter', 'Accept a suggestion; press again to run.'],
                ['Ctrl / Cmd + K', 'Focus and select the command input.'],
                ['Escape', 'Dismiss suggestions and clear the input.']
            ].forEach(([key, text]) => {
                node('kbd', key, node('dt', '', keys));
                node('dd', text, keys);
            });
            const paths = node('section', '', guides);
            node('h3', 'Paths & arguments', paths);
            const pathList = node('dl', '', paths);
            [['./', 'Current location'], ['../', 'Parent directory'], ['~/', 'Website root'], ['"About Me"', 'Quotes keep a title with spaces together']].forEach(([path, text]) => {
                node('code', path, node('dt', '', pathList));
                node('dd', text, pathList);
            });
            node('p', '<required> · [optional] · Tab to autocomplete', panel, 'help-footnote');
            term.addOutput(panel);
        },
        ls: (args, term) => {
            const target = (args[0] || data.section).replace(/^\/+|\/+$/g, '');
            if (!target) return list([...sections, ...pages.filter(p => !p.section)], term);
            if (target === 'pages') return list(pages.filter(p => !p.section), term);
            if (!sections.some(s => s.name === target)) return term.addOutput(`Directory not found: ${target}`, 'error');
            list(pages.filter(p => p.section === target), term);
        },
        cd: (args, term) => {
            const target = args.join(' ') || '/';
            if (['/', '~', 'home'].includes(target)) return go(data.home);
            if (target === '..') return go(data.parent);
            const results = [...sections, ...pages].filter(item => aliases(item).some(alias => normalize(alias) === normalize(target)));
            if (results.length === 1) go(results[0].url);
            else if (results.length > 1) list(results, term);
            else term.addOutput(`Path not found: ${target}`, 'error');
        },
        cat: (args, term) => {
            if (!args.length) return term.addOutput('Usage: cat <title>', 'error');
            const exact = pages.filter(p => p.title.toLowerCase() === query(args));
            const results = exact.length ? exact : matches(args);
            if (results.length === 1) go(results[0].url);
            else list(results, term);
        },
        find: (args, term) => args.length ? list(matches(args, true), term) : term.addOutput('Usage: find <query>'),
        home: () => go(data.home),
        back: () => window.history.length > 1 ? window.history.back() : go(data.home),
        clear: (_, term) => term.clear(),
        history: (_, term) => term.addOutput(term.history.map((cmd, i) => `${i + 1}  ${cmd}`).join('\n')),
        about: (_, term) => pageCommand('about', term),
        contact: (_, term) => pageCommand('contact', term),
        pwd: (_, term) => term.addOutput(window.location.pathname),
        whoami: (_, term) => term.addOutput(`visitor@${window.location.hostname}`),
        echo: (args, term) => term.addOutput(args.join(' ')),
        date: (_, term) => term.addOutput(new Date().toString())
    };
    window.commands.grep = window.commands.find;
    window.completeArguments = shell.complete;
    window.commands.ls = (args, term) => {
        const target = args.join(' ') || '.';
        const found = shell.lookup(target, true);
        const path = found.length === 1 ? found[0].path : shell.resolve(target);
        if (path !== '/' && !shell.entries.some(p => p.directory && p.path === path)) {
            return term.addOutput(`Directory not found: ${target}. Try ls / or cd <page title>.`, 'error');
        }
        list(shell.entries.filter(p => p.path !== path && p.path.startsWith(path) && !p.path.slice(path.length).replace(/\/$/, '').includes('/')), term);
    };
    window.commands.cd = (args, term) => {
        const target = args.join(' ') || '~';
        if (shell.resolve(target) === '/') return go(data.home);
        const results = shell.lookup(target);
        if (results.length === 1) go(results[0].url);
        else if (results.length > 1) list(results, term);
        else term.addOutput(`Path not found: ${target}. Use ls or Tab to explore.`, 'error');
    };
    window.commands.cat = (args, term) => {
        if (!args.length) return term.addOutput('Usage: cat <path or title>', 'error');
        const results = shell.lookup(args.join(' ')).filter(p => !p.directory);
        if (results.length === 1) go(results[0].url);
        else if (results.length > 1) list(results, term);
        else term.addOutput('Page not found. Use find <query> or Tab to explore.', 'error');
    };
})();
