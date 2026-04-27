document.addEventListener('DOMContentLoaded', () => {
    // ===== Elements =====
    const stageName = document.getElementById('stage-name');
    const stageGift = document.getElementById('stage-gift');
    const stageEnvelope = document.getElementById('stage-envelope');
    const stageLetter = document.getElementById('stage-letter');
    
    const nameInput = document.getElementById('nameInput');
    const nameBtn = document.getElementById('nameBtn');
    const giftTitle = document.getElementById('giftTitle');
    const dearText = document.getElementById('dearText');
    const giftBox = document.getElementById('giftBox');
    const envelope = document.getElementById('envelope');
    
    const tulipField = document.getElementById('tulipField');
    const heartField = document.getElementById('heartField');
    const sparkleField = document.getElementById('sparkleField');
    const musicToggle = document.getElementById('musicToggle');
    
    let recipientName = 'Seseorang yang Spesial';
    let isMusicPlaying = false;
    let audioCtx = null;
    let musicInterval = null;

    // ===== Shared SVG Definitions Access =====
    const svgDefs = document.querySelector('svg[style*="position:absolute"] defs');

    // ===== Navigation Helper =====
    function goToStage(targetStage) {
        document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
        targetStage.classList.add('active');
    }

    // ===== Back Buttons =====
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = btn.getAttribute('data-target');
            const targetStage = document.getElementById(targetId);
            if (targetStage) goToStage(targetStage);
        });
    });

    // ===== Stage 0: Name Input =====
    nameBtn.addEventListener('click', () => {
        const val = nameInput.value.trim();
        if (val) {
            recipientName = val;
        }
        // Update personalized text
        giftTitle.textContent = `Selamat Ulang Tahun, ${recipientName}!`;
        dearText.textContent = `Untuk ${recipientName} yang Tercinta,`;
        
        goToStage(stageGift);
        launchConfetti(2000);
    });

    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') nameBtn.click();
    });

    // ===== Background Particles =====
    function createFallingTulips() {
        const tulipSymbols = ['🌷', '✿', '❀', '🌸'];
        const colors = ['#ffb6c1', '#ffc0cb', '#ffffff', '#d4a5a5', '#f4e4a6'];
        
        for (let i = 0; i < 20; i++) {
            const petal = document.createElement('div');
            petal.classList.add('tulip-petal');
            petal.textContent = tulipSymbols[Math.floor(Math.random() * tulipSymbols.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDuration = (Math.random() * 5 + 8) + 's';
            petal.style.animationDelay = (Math.random() * 10) + 's';
            petal.style.fontSize = (Math.random() * 16 + 14) + 'px';
            petal.style.color = colors[Math.floor(Math.random() * colors.length)];
            petal.style.filter = `drop-shadow(0 0 ${Math.random() * 6 + 2}px ${colors[Math.floor(Math.random() * colors.length)]})`;
            tulipField.appendChild(petal);
        }
    }

    function createFloatingHearts() {
        const heartSymbols = ['❤️', '💖', '💕', '💗', '💝'];
        const colors = ['#ff6b6b', '#ff8e8e', '#ffb6c1', '#ffd4d4', '#ffffff'];
        
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-particle');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 4 + 10) + 's';
            heart.style.animationDelay = (Math.random() * 8) + 's';
            heart.style.fontSize = (Math.random() * 12 + 12) + 'px';
            heartField.appendChild(heart);
        }
    }

    function createSparkles() {
        for (let i = 0; i < 30; i++) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
            sparkle.style.animationDelay = (Math.random() * 4) + 's';
            sparkleField.appendChild(sparkle);
        }
    }

    createFallingTulips();
    createFloatingHearts();
    createSparkles();

    // ===== Confetti Launcher =====
    function launchConfetti(duration = 4000) {
        const end = Date.now() + duration;
        const colors = ['#800000', '#a52a2a', '#ffffff', '#fdf6f0', '#d4af37', '#f4e4a6'];

        const settings = {
            startVelocity: 35,
            spread: 360,
            ticks: 70,
            zIndex: 100,
            colors: colors,
            shapes: ['circle', 'square'],
            scalar: 1.2
        };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(() => {
            const timeLeft = end - Date.now();
            if (timeLeft <= 0) {
                clearInterval(interval);
                return;
            }

            const particleCount = 60 * (timeLeft / duration);

            confetti(Object.assign({}, settings, {
                particleCount: particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));

            confetti(Object.assign({}, settings, {
                particleCount: particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
    }

    // ===== Stage 1: Gift Click =====
    giftBox.addEventListener('click', () => {
        giftBox.parentElement.classList.add('gift-opening');

        if (typeof confetti === 'function') {
            launchConfetti(3000);
        }

        setTimeout(() => {
            goToStage(stageEnvelope);
            launchConfetti(2000);
        }, 1200);
    });

    // ===== Stage 2: Envelope Click =====
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');

        if (typeof confetti === 'function') {
            launchConfetti(2500);
        }

        setTimeout(() => {
            goToStage(stageLetter);
            setTimeout(() => {
                launchConfetti(5000);
            }, 600);
        }, 1200);
    });

    // ===== Music - MP3 Player =====
    const bgMusic = document.getElementById('bgMusic');
    const iconPlay = musicToggle.querySelector('.icon-play');
    const iconPause = musicToggle.querySelector('.icon-pause');

    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicToggle.classList.add('active');
                iconPlay.style.display = 'none';
                iconPause.style.display = 'block';
            }).catch(err => {
                console.log('Audio play failed:', err);
            });
        } else {
            bgMusic.pause();
            musicToggle.classList.remove('active');
            iconPlay.style.display = 'block';
            iconPause.style.display = 'none';
        }
    });
});

