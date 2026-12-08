// Enhanced navigation and routing
(function() {
    'use strict';
    
    // Handle keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K: Focus terminal input
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const input = document.getElementById('terminal-input');
            if (input) {
                input.focus();
                input.select();
            }
        }
        
        // Escape: Clear input
        if (e.key === 'Escape' && e.target.id === 'terminal-input') {
            const input = document.getElementById('terminal-input');
            if (input) {
                input.value = '';
                input.focus();
            }
        }
    });
    
    // Handle link clicks to maintain terminal experience
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        
        if (link && link.href) {
            const url = new URL(link.href);
            if (!['http:', 'https:'].includes(url.protocol)) return;
            const baseURL = new URL(window.siteData.baseURL);
            
            // Internal link - keep terminal experience
            if (url.hostname === baseURL.hostname) {
                // Let default behavior handle it
                return;
            }
            
            // External link - open in new tab
            if (link.hostname !== window.location.hostname) {
                e.preventDefault();
                window.open(link.href, '_blank', 'noopener,noreferrer');
            }
        }
    });
    
    // Add smooth scrolling to anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.getElementById(decodeURIComponent(this.hash.slice(1)));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Page load animations
    function animatePageLoad() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const content = document.querySelector('.welcome-screen, .post-single, .list-page');
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                content.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            }, 50);
        }
    }
    
    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', animatePageLoad);
    } else {
        animatePageLoad();
    }
    
    function getCodeToolbar(block) {
        let toolbar = block.querySelector('.highlight-toolbar');
        if (!toolbar) {
            toolbar = document.createElement('div');
            toolbar.className = 'highlight-toolbar';
            block.prepend(toolbar);
        }
        return toolbar;
    }

    // Add copy button to code blocks
    function addCopyButtons() {
        document.querySelectorAll('.highlight').forEach((block) => {
            if (block.querySelector('.highlight-copy-btn')) return;
            
            const button = document.createElement('button');
            button.className = 'highlight-copy-btn';
            button.type = 'button';
            button.textContent = 'Copy';
            
            button.addEventListener('click', async () => {
                const code = block.querySelector('code');
                if (code) {
                    try {
                        await navigator.clipboard.writeText(code.textContent);
                        button.textContent = 'Copied!';
                        setTimeout(() => {
                            button.textContent = 'Copy';
                        }, 2000);
                    } catch (err) {
                        button.textContent = 'Failed';
                        setTimeout(() => {
                            button.textContent = 'Copy';
                        }, 2000);
                    }
                }
            });
            
            getCodeToolbar(block).appendChild(button);
        });
    }
    
    // Add language labels to code blocks
    function addLanguageLabels() {
        document.querySelectorAll('.highlight').forEach((block) => {
            const code = block.querySelector('code[class*="language-"]');
            if (code && !block.querySelector('.highlight-label')) {
                const classes = code.className.split(' ');
                const langClass = classes.find(cls => cls.startsWith('language-'));
                
                if (langClass) {
                    const lang = langClass.replace('language-', '');
                    const label = document.createElement('span');
                    label.className = 'highlight-label';
                    label.textContent = lang;
                    getCodeToolbar(block).prepend(label);
                }
            }
        });
    }
    
    // Initialize code block enhancements
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            addCopyButtons();
            addLanguageLabels();
        });
    } else {
        addCopyButtons();
        addLanguageLabels();
    }
    
    // Handle mobile viewport height fix
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', setVH);
    
    // Touch support for mobile
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        // Swipe up (scroll down)
        if (diff > swipeThreshold) {
            // Let natural scrolling handle it
        }
        
        // Swipe down (scroll up or go back)
        if (diff < -swipeThreshold) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop === 0) {
                // At top of page, could go back
                // window.history.back();
            }
        }
    }
})();
