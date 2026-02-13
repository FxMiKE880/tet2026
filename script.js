// Countdown timer function
let lastFireworksTime = 0;
function updateCountdown() {
    const now = new Date();
    // const tet = new Date(2026, 1, 17, 0, 0, 0);
    const tet = new Date(2026, 1, 13, 15, 40, 0);
    const diff = tet - now;

    let days = 0, hours = 0, minutes = 0, seconds = 0;

    if (diff > 0) {
        days = Math.floor(diff / (1000 * 60 * 60 * 24));
        hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        minutes = Math.floor((diff / (1000 * 60)) % 60);
        seconds = Math.floor((diff / 1000) % 60);
    } else {
        // Trigger fireworks when countdown reaches zero
        triggerFireworks();
    }
    // triggerFireworks();
    // Update display
    const daysElem = document.getElementById('days');
    const hoursElem = document.getElementById('hours');
    const minutesElem = document.getElementById('minutes');
    const secondsElem = document.getElementById('seconds');

    if (daysElem) daysElem.textContent = days.toString().padStart(2, '0');
    if (hoursElem) hoursElem.textContent = hours.toString().padStart(2, '0');
    if (minutesElem) minutesElem.textContent = minutes.toString().padStart(2, '0');
    if (secondsElem) secondsElem.textContent = seconds.toString().padStart(2, '0');
}

// Enhanced fireworks animation with multiple effects and particle types
function triggerFireworks() {
    const container = document.getElementById('fireworks-container');
    if (!container) return;

    // Prevent lag by throttling
    const now = Date.now();
    if (now - lastFireworksTime < 3000) return;
    lastFireworksTime = now;

    const colors = ['🔴', '🟡', '🟢', '🔵', '🟣', '⭐', '💛', '✨'];
    const emojis = ['🎆', '✨', '🎇', '🎉', '🎊', '🌟', '💥', '🎈', '🎀', '🎁', '🌠', '💫'];
    const sparkles = ['✨', '⭐', '🌟', '💫', '🌠'];
    
    // Effect 1: Large bursts with mixed content
    function createBurst(x, y, particleCount, burstType = 'mixed') {
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'firework';
                
                // Vary particle types
                if (burstType === 'mixed') {
                    const useEmoji = Math.random() > 0.3;
                    particle.textContent = useEmoji ? 
                        emojis[Math.floor(Math.random() * emojis.length)] :
                        colors[Math.floor(Math.random() * colors.length)];
                } else if (burstType === 'sparkles') {
                    particle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
                    particle.classList.add('sparkle');
                }
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.fontSize = (0.8 + Math.random() * 1.8) + 'rem';
                
                // Multiple burst patterns
                const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
                const distance = 150 + Math.random() * 200;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance - (80 + Math.random() * 120);
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.setProperty('--duration', (1 + Math.random() * 0.8) + 's');
                
                particle.style.transform = `rotate(${Math.random() * 360}deg)`;
                
                container.appendChild(particle);
                
                setTimeout(() => particle.remove(), 2000);
            }, i * 10);
        }
    }
    
    // Effect 2: Ring burst
    function createRingBurst(x, y, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'firework ring-burst';
            particle.textContent = sparkles[i % sparkles.length];
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.fontSize = '1.5rem';
            
            const angle = (i / count) * Math.PI * 2;
            const distance = 180;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            particle.style.setProperty('--duration', '1.5s');
            
            container.appendChild(particle);
            setTimeout(() => particle.remove(), 1500);
        }
    }
    
    // Effect 3: Rocket launch effect
    function createRocket(startX, startY, endX, endY) {
        const rocket = document.createElement('div');
        rocket.className = 'firework rocket';
        rocket.textContent = '🚀';
        
        rocket.style.left = startX + 'px';
        rocket.style.top = startY + 'px';
        rocket.style.fontSize = '1.5rem';
        
        const tx = endX - startX;
        const ty = endY - startY;
        
        rocket.style.setProperty('--tx', tx + 'px');
        rocket.style.setProperty('--ty', ty + 'px');
        rocket.style.setProperty('--duration', '0.8s');
        
        container.appendChild(rocket);
        
        // Burst when rocket reaches peak
        setTimeout(() => {
            rocket.remove();
            createBurst(endX, endY, 40, 'mixed');
        }, 800);
    }
    
    // Effect 4: Heart-shaped fireworks with better shape
    function createHeartBurst(x, y) {
        const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];
        const heartCount = 80;
        
        // Create improved heart shape pattern
        for (let i = 0; i < heartCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'firework heart-burst';
                particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.fontSize = (0.9 + Math.random() * 1.3) + 'rem';
                
                // Improved heart curve formula for better shape
                const t = (i / heartCount) * Math.PI * 2;
                const a = Math.sin(t);
                const b = Math.cos(t);
                
                // Parametric heart equations
                const hx = 16 * Math.pow(a, 3);
                const hy = 13 * b - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
                
                // Better scaling
                const scale = 12;
                const tx = hx * scale + (Math.random() - 0.5) * 30;
                const ty = -hy * scale + (Math.random() - 0.5) * 30;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.setProperty('--duration', (1.3 + Math.random() * 0.4) + 's');
                
                particle.style.filter = 'drop-shadow(0 0 8px rgba(255, 105, 180, 0.9))';
                
                container.appendChild(particle);
                setTimeout(() => particle.remove(), 1800);
            }, i * 8);
        }
    }
    
    // Effect 5: Socket/Spray fireworks (directional spray) - Improved
    function createSocketFireworks(x, y) {
        const sparkles = ['✨', '⭐', '🌟', '💫', '🌠'];
        const colors = ['🔴', '🟡', '🟢', '🔵', '🟣', '💛'];
        const socketCount = 180;
        
        // Create spray in multiple directions with burst effect
        for (let i = 0; i < socketCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'firework socket-burst';
                
                // Mix sparkles and colors for better visual effect
                const useSparkle = Math.random() > 0.35;
                particle.textContent = useSparkle ? 
                    sparkles[Math.floor(Math.random() * sparkles.length)] :
                    colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                particle.style.fontSize = (0.7 + Math.random() * 1.5) + 'rem';
                
                // Improved multi-directional spray pattern
                const baseAngle = (i / socketCount) * Math.PI * 2; // Full circle distribution
                const randomSpread = (Math.random() - 0.5) * 0.6;
                const distance = 100 + Math.random() * 300;
                
                const tx = Math.cos(baseAngle + randomSpread) * distance;
                const ty = Math.sin(baseAngle + randomSpread) * distance + (Math.random() * 80 - 40);
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                particle.style.setProperty('--duration', (0.9 + Math.random() * 0.7) + 's');
                
                particle.style.filter = 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.9))';
                
                container.appendChild(particle);
                setTimeout(() => particle.remove(), 1700);
            }, i * 4);
        }
    }
    
    // Create multiple types of bursts
    const burstCount = 11;
    let hasHeart = false;
    let hasRocket = false;
    let hasSocket = false;
    
    for (let burst = 0; burst < burstCount; burst++) {
        const delay = burst * 200;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.4) + window.innerHeight * 0.3;
        
        setTimeout(() => {
            const rand = Math.random();
            
            // Include heart burst (20% chance)
            if (!hasHeart && rand < 0.2) {
                hasHeart = true;
                createHeartBurst(x, window.innerHeight / 3);
            } 
            // Include rocket launch (15% chance)
            else if (!hasRocket && rand < 0.35) {
                hasRocket = true;
                createRocket(x, window.innerHeight - 100, x, y - 150);
            }
            // Include socket/spray fireworks (15% chance)
            else if (!hasSocket && rand < 0.5) {
                hasSocket = true;
                createSocketFireworks(x, y - 80);
            }
            // Regular bursts
            else {
                const burstType = Math.floor(Math.random() * 3);
                createRocket(x, window.innerHeight - 100, x, y - 150);
            }
        }, delay);
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);

// Initial update
updateCountdown();

// Add click event to trigger fireworks for testing
document.body.addEventListener('dblclick', () => {
    triggerFireworks();
});
