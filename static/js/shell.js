// Shared, DOM-independent shell semantics.
(() => {
    function parse(text, partial = false) {
        const words = []; let word = '', quote = '', escape = false, active = false;
        for (const char of text) {
            if (escape) { word += char; escape = false; active = true; }
            else if (char === '\\' && quote !== "'") { escape = true; active = true; }
            else if (quote) { if (char === quote) quote = ''; else word += char; }
            else if (char === '"' || char === "'") { quote = char; active = true; }
            else if (/\s/.test(char)) { if (active) words.push(word); word = ''; active = false; }
            else { word += char; active = true; }
        }
        if (!partial && (quote || escape)) throw new Error(quote ? 'Unclosed quote. Close the quote and try again.' : 'Incomplete escape. Add a character after the backslash.');
        if (active) words.push(word);
        return words;
    }
    function normalize(path) {
        const parts = [];
        for (const part of path.split('/')) {
            if (part === '..') parts.pop();
            else if (part && part !== '.') parts.push(part);
        }
        return '/' + parts.join('/') + (parts.length ? '/' : '');
    }
    function create(data, pathname) {
        const base = normalize(new URL(data.home, 'https://local.test').pathname);
        const strip = url => {
            const path = new URL(url, 'https://local.test').pathname;
            return normalize(path.startsWith(base) ? path.slice(base.length) : path);
        };
        const cwd = strip(pathname);
        const entries = [...(data.sections || []).map(p => ({...p, directory: true})), ...(data.content || [])].map(p => ({...p, path: strip(p.url)}));
        const resolve = input => {
            if (input === '~') return '/';
            if (input.startsWith('~/')) return normalize(input.slice(1));
            if (base !== '/' && input.startsWith(base)) return strip(input);
            return normalize(input.startsWith('/') ? input : cwd + input);
        };
        function lookup(input, directories = false) {
            const pool = entries.filter(p => !directories || p.directory);
            const exact = pool.filter(p => p.path.toLowerCase() === resolve(input).toLowerCase());
            if (exact.length || /[/.~]/.test(input)) return exact;
            return pool.filter(p => [p.title, p.name, p.path.split('/').filter(Boolean).pop()].some(v => v?.toLowerCase() === input.toLowerCase()));
        }
        function complete(command, prefix) {
            const pool = entries.filter(p => command === 'ls' ? p.directory : command === 'cat' ? !p.directory : true);
            if (!['cd', 'ls', 'cat'].includes(command)) return [];
            const slash = prefix.lastIndexOf('/');
            const head = slash >= 0 ? prefix.slice(0, slash + 1) : '';
            const tail = prefix.slice(slash + 1).toLowerCase();
            const parent = resolve(head || '.');
            const paths = pool.filter(p => p.path.startsWith(parent) && p.path !== parent).map(p => {
                const rest = p.path.slice(parent.length).replace(/\/$/, '');
                return rest.includes('/') ? null : head + rest + (p.directory ? '/' : '');
            }).filter(v => v && v.slice(head.length).toLowerCase().startsWith(tail));
            const titles = slash < 0 ? pool.map(p => p.title || p.name).filter(v => v.toLowerCase().startsWith(prefix.toLowerCase())) : [];
            return [...new Set([...paths, ...titles])].sort();
        }
        return {cwd, entries, resolve, lookup, complete};
    }
    function suggest(word, options) {
        const distance = other => {
            let row = Array.from({length: other.length + 1}, (_, i) => i);
            for (let i = 0; i < word.length; i++) {
                const next = [i + 1];
                for (let j = 0; j < other.length; j++) next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (word[i] !== other[j])));
                row = next;
            }
            return row[other.length];
        };
        return options.map(value => ({value, score: distance(value)})).filter(p => p.score <= 2).sort((a,b) => a.score - b.score)[0]?.value;
    }
    window.NancyShell = {parse, normalize, create, suggest};
})();
