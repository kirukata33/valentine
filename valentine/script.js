  // Create particles
        function createParticle() {
            const container = document.getElementById('particlesContainer');
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            
            // Random color between cyan and pink
            if (Math.random() > 0.5) {
                particle.style.background = 'var(--cyber-pink)';
                particle.style.boxShadow = '0 0 10px var(--cyber-pink)';
            }
            
            container.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 15000);
        }

        // Create particles periodically
        setInterval(createParticle, 500);

        // Initial particles
        for (let i = 0; i < 20; i++) {
            setTimeout(createParticle, i * 100);
        }

        // Reveal secret message
        function revealSecret() {
            const box = document.getElementById('secretBox');
            box.classList.add('revealed');
            
            // Create particle explosion
            for (let i = 0; i < 30; i++) {
                setTimeout(createParticle, i * 50);
            }

            // Glitch effect
            const btn = event.target;
            btn.textContent = '❤️ Pesan Terbuka';
            btn.style.background = 'var(--cyber-pink)';
            btn.style.color = 'white';
        }

        // Typing indicator effect
        const chatBubbles = document.querySelectorAll('.chat-bubble');
        chatBubbles.forEach((bubble, index) => {
            bubble.style.animationDelay = (index * 0.3) + 's';
        });

        // Mouse trail effect
        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.95) {
                const trail = document.createElement('div');
                trail.style.position = 'fixed';
                trail.style.left = e.clientX + 'px';
                trail.style.top = e.clientY + 'px';
                trail.style.width = '4px';
                trail.style.height = '4px';
                trail.style.background = Math.random() > 0.5 ? 'var(--cyber-pink)' : 'var(--neon-blue)';
                trail.style.borderRadius = '50%';
                trail.style.pointerEvents = 'none';
                trail.style.zIndex = '9999';
                trail.style.boxShadow = '0 0 10px currentColor';
                trail.style.animation = 'fadeOut 1s forwards';
                document.body.appendChild(trail);

                setTimeout(() => trail.remove(), 1000);
            }
        });

        // Add fadeOut animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                to {
                    opacity: 0;
                    transform: scale(0);
                }
            }
        `;
        document.head.appendChild(style);

        // Connection pulse effect
        setInterval(() => {
            const line = document.querySelector('.connection-line');
            line.style.boxShadow = '0 0 20px var(--neon-blue)';
            setTimeout(() => {
                line.style.boxShadow = 'none';
            }, 500);
        }, 3000);