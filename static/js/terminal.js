// Terminal Core Functionality
class Terminal {
    constructor() {
        this.output = document.getElementById('terminal-output');
        this.input = document.getElementById('terminal-input');
        this.inputLine = document.getElementById('terminal-input-line');
        this.history = [];
        this.historyIndex = -1;
        this.currentPath = '/';
        
        this.init();
    }
    
    init() {
        const path = window.siteShell.cwd;
        const configured = window.siteData.params.prompt || 'visitor@nancyterm:~$';
        this.prompt = configured.includes(':') ? configured.replace(/:.*$/, `:~${path === '/' ? '' : path.replace(/\/$/, '')}$`) : `${configured} ~${path}`;
        this.inputLine.querySelector('.prompt').textContent = this.prompt;
        this.menu = document.createElement('div');
        this.menu.className = 'completion-menu';
        this.menu.id = 'terminal-completions';
        this.menu.setAttribute('role', 'listbox');
        this.menu.setAttribute('aria-label', 'Completion suggestions');
        this.inputLine.append(this.menu);
        this.input.setAttribute('role', 'combobox');
        this.input.setAttribute('aria-controls', this.menu.id);
        this.input.setAttribute('aria-autocomplete', 'list');
        this.closeCompletion();
        this.input.addEventListener('input', () => this.closeCompletion());
        this.input.addEventListener('blur', () => this.closeCompletion());
        // Focus input when clicking anywhere in terminal
        try { this.history = JSON.parse(sessionStorage.getItem('nancyterm-history') || '[]'); } catch (_) { this.history = []; }
        if (!Array.isArray(this.history)) this.history = [];
        this.historyIndex = this.history.length;
        
        // Handle input submission
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                if (this.completion) { this.closeCompletion(); return; }
                this.handleCommand(this.input.value.trim());
                this.input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.completion) { this.cycleCompletion(-1); return; }
                this.navigateHistory('up');
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.completion) { this.cycleCompletion(1); return; }
                this.navigateHistory('down');
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.handleAutocomplete(e.shiftKey ? -1 : 1);
            } else if (e.key === 'Escape') {
                this.closeCompletion();
            }
        });
        
        // Auto-focus on load
        if (window.matchMedia('(pointer: fine)').matches) this.input.focus();
    }
    
    handleCommand(commandStr) {
        if (!commandStr) return;
        
        // Add to history
        this.history.push(commandStr);
        this.history = this.history.slice(-100);
        try { sessionStorage.setItem('nancyterm-history', JSON.stringify(this.history)); } catch (_) { /* Storage is optional. */ }
        this.historyIndex = this.history.length;
        
        // Display command
        this.addOutput(`${this.prompt} ${commandStr}`, 'command');
        
        // Parse command
        let parts;
        try { parts = window.NancyShell.parse(commandStr); }
        catch (error) { this.addOutput(error.message, 'error'); this.scrollToBottom(); return; }
        if (!parts.length) return;
        const command = parts[0].toLowerCase();
        const args = parts.slice(1);
        
        // Execute command
        if (window.commands && Object.hasOwn(window.commands, command)) {
            window.commands[command](args, this);
        } else {
            const suggestion = window.NancyShell.suggest(command, Object.keys(window.commands || {}));
            this.addOutput(`Command not found: ${command}.${suggestion ? ` Did you mean '${suggestion}'?` : " Type 'help' for available commands."}`, 'error');
        }
        
        // Scroll to bottom
        this.scrollToBottom();
    }
    
    navigateHistory(direction) {
        if (this.history.length === 0) return;
        
        if (direction === 'up') {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                this.input.value = this.history[this.historyIndex];
            }
        } else if (direction === 'down') {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                this.input.value = this.history[this.historyIndex];
            } else {
                this.historyIndex = this.history.length;
                this.input.value = '';
            }
        }
    }
    
    closeCompletion() {
        this.completion = null;
        this.menu.hidden = true;
        this.menu.replaceChildren();
        this.input.setAttribute('aria-expanded', 'false');
        this.input.removeAttribute('aria-activedescendant');
    }

    cycleCompletion(direction) {
        const state = this.completion;
        state.index = (state.index + direction + state.items.length) % state.items.length;
        const candidate = state.items[state.index];
        this.input.value = state.command ? `${state.command} ${JSON.stringify(candidate)}` : candidate + ' ';
        [...this.menu.children].forEach((option, index) => {
            option.setAttribute('aria-selected', String(index === state.index));
        });
        this.input.setAttribute('aria-activedescendant', `completion-${state.index}`);
        this.menu.children[state.index].scrollIntoView({block: 'nearest'});
    }

    handleAutocomplete(direction = 1) {
        if (this.completion) { this.cycleCompletion(direction); return; }
        const value = this.input.value.trimStart();
        const match = value.match(/^(\S+)\s+(.*)$/);
        const prefix = match ? window.NancyShell.parse(match[2], true).join(' ') : value;
        const candidates = match
            ? (window.completeArguments?.(match[1].toLowerCase(), prefix) || [])
            : Object.keys(window.commands || {}).filter(cmd => cmd.startsWith(prefix.toLowerCase()));
        if (candidates.length === 1) {
            const candidate = candidates[0];
            this.input.value = match
                ? `${match[1]} ${/\s/.test(candidate) ? JSON.stringify(candidate) : candidate}`
                : candidate + ' ';
        } else if (candidates.length > 1) {
            this.completion = {items: candidates, index: direction === 1 ? -1 : 0, command: match ? match[1] : ''};
            candidates.forEach((candidate, index) => {
                const option = document.createElement('div');
                option.id = `completion-${index}`;
                option.setAttribute('role', 'option');
                option.textContent = candidate;
                const kind = document.createElement('span');
                kind.className = 'completion-kind';
                const entry = match ? window.siteShell.lookup(candidate)[0] : null;
                kind.textContent = !match ? 'command' : entry?.directory ? 'directory' : 'page';
                option.append(kind);
                option.addEventListener('mousedown', event => event.preventDefault());
                option.addEventListener('click', () => {
                    this.completion.index = index - 1;
                    this.cycleCompletion(1);
                    this.closeCompletion();
                    this.input.focus();
                });
                this.menu.append(option);
            });
            this.menu.hidden = false;
            this.input.setAttribute('aria-expanded', 'true');
            this.cycleCompletion(direction);
        }
    }
    
    addOutput(content, type = 'default') {
        const line = document.createElement('div');
        line.className = `output-line ${type}`;
        
        if (typeof content === 'string') {
            line.textContent = content;
        } else {
            line.appendChild(content);
        }
        
        this.output.appendChild(line);
    }
    
    addHTML(html) {
        const container = document.createElement('div');
        container.className = 'command-result';
        container.innerHTML = html;
        this.output.appendChild(container);
    }
    
    clear() {
        this.output.innerHTML = '';
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.output.scrollTop = this.output.scrollHeight;
        }, 10);
    }
    
    setPath(path) {
        this.currentPath = path;
    }
    
    getPath() {
        return this.currentPath;
    }
}

// Initialize terminal when DOM is ready
let terminal;
document.addEventListener('DOMContentLoaded', () => {
    terminal = new Terminal();
    window.terminal = terminal;
});
