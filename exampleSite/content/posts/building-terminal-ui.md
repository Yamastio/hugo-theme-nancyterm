---
title: "Building a Terminal UI with CSS"
date: 2026-12-06
draft: false
tags: ["css", "web-design", "tutorial"]
---

# Building a Terminal UI with CSS

Creating a terminal-style interface on the web is a great way to give your site a unique, developer-friendly aesthetic. Here's how to build one.

## The Core Concept

A terminal UI consists of three main components:

1. **Terminal Window**: The container with window controls
2. **Output Area**: Where command results are displayed
3. **Input Line**: Where users type commands

## CSS Variables

Start by defining your color scheme:

```css
:root {
    --bg-primary: #1e1e1e;
    --bg-secondary: #252526;
    --text-primary: #d4d4d4;
    --accent-primary: #4ec9b0;
    --accent-secondary: #569cd6;
    --font-mono: 'JetBrains Mono', monospace;
}
```

## The Terminal Container

```css
#terminal-container {
    width: 100%;
    max-width: 1200px;
    background: var(--bg-secondary);
    border-radius: 8px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    overflow: hidden;
}
```

## Window Controls

Add those classic macOS-style buttons:

```css
.terminal-buttons .btn {
    width: 12px;
    height: 12px;
    border-radius: 50%;
}

.btn-close { background: #ff5f56; }
.btn-minimize { background: #ffbd2e; }
.btn-maximize { background: #27c93f; }
```

## The Input Line

```css
.input-line {
    display: flex;
    align-items: center;
    gap: 10px;
}

.prompt {
    color: var(--accent-success);
    font-weight: 500;
}

#terminal-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--text-primary);
    font-family: var(--font-mono);
}
```

## Blinking Cursor

Add a classic blinking cursor effect:

```css
.cursor {
    animation: blink 1s step-end infinite;
}

@keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
}
```

## Smooth Animations

Make output lines slide in smoothly:

```css
.output-line {
    animation: slideIn 0.2s ease-out;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-10px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
```

## Mobile Responsive

Don't forget mobile users:

```css
@media (max-width: 768px) {
    #terminal-container {
        border-radius: 5px;
        min-height: 500px;
    }
    
    #terminal-body {
        padding: 15px;
    }
}
```

## Pro Tips

1. **Use Monospace Fonts**: JetBrains Mono, Fira Code, or Courier New
2. **Keep Contrast High**: Ensure text is readable
3. **Add Keyboard Shortcuts**: Ctrl+K to focus input, Escape to clear
4. **Smooth Scrolling**: Auto-scroll to bottom on new output

## Conclusion

With these CSS techniques, you can create a beautiful terminal interface that's both functional and visually appealing. The key is attention to detail and smooth interactions.

Happy coding! 🎨
