(function() {
    'use strict';
    
    // Visitor counter animation
    function animateCounter() {
        const counter = document.getElementById('visitorCount');
        if (!counter) return;
        
        let count = 1337;
        const increment = () => {
            count += Math.floor(Math.random() * 3) + 1;
            counter.textContent = count.toString().padStart(6, '0');
        };
        
        setInterval(increment, Math.random() * 5000 + 5000);
    }
    
    // Matrix rain effect
    function createMatrixRain() {
        const matrixContainer = document.querySelector('.matrix-rain');
        if (!matrixContainer) return;
        
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
        const columns = Math.floor(window.innerWidth / 20);
        
        for (let i = 0; i < columns; i++) {
            const column = document.createElement('div');
            column.style.cssText = `
                position: absolute;
                left: ${i * 20}px;
                top: -100%;
                color: #00ff00;
                font-family: 'Courier New', monospace;
                font-size: 14px;
                opacity: 0.3;
                animation: matrix-fall ${Math.random() * 3 + 2}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            
            for (let j = 0; j < 20; j++) {
                const char = document.createElement('div');
                char.textContent = chars[Math.floor(Math.random() * chars.length)];
                char.style.cssText = `
                    opacity: ${Math.random()};
                    animation: char-flicker ${Math.random() * 2 + 1}s ease-in-out infinite;
                `;
                column.appendChild(char);
            }
            
            matrixContainer.appendChild(column);
        }
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes matrix-fall {
                0% { transform: translateY(-100vh); }
                100% { transform: translateY(100vh); }
            }
            @keyframes char-flicker {
                0%, 100% { opacity: 0.1; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Glitch effect
    function createGlitchEffect() {
        const title = document.querySelector('.logo-text');
        if (!title) return;
        
        const originalText = title.textContent;
        const glitchChars = '!@#$%^&*()_+-={}[]|\\:";\'<>?,./~`';
        
        function glitch() {
            const glitchedText = originalText.split('').map(char => {
                if (Math.random() < 0.1) {
                    return glitchChars[Math.floor(Math.random() * glitchChars.length)];
                }
                return char;
            }).join('');
            
            title.textContent = glitchedText;
            
            setTimeout(() => {
                title.textContent = originalText;
            }, 50);
        }
        
        function scheduleGlitch() {
            setTimeout(() => {
                glitch();
                scheduleGlitch();
            }, Math.random() * 10000 + 5000);
        }
        
        scheduleGlitch();
    }
    
    // Initialize everything
    document.addEventListener('DOMContentLoaded', () => {
        animateCounter();
        createMatrixRain();
        createGlitchEffect();
        
        console.log(`
        ╔══════════════════════════════════════╗
        ║     WELCOME TO CYBER ZONE 2000!     ║
        ║        Made with 💚 in 2000         ║
        ╚══════════════════════════════════════╝
        `);
    });
    
})();