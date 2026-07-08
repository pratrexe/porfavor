document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const particlesContainer = document.getElementById('particles-container');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const mainCard = document.querySelector('.card');
    const mainImage = document.getElementById('main-image');
    const headlineText = document.getElementById('headline-text');
    const dialogueContent = document.getElementById('dialogue-content');
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const buttonContainer = document.getElementById('button-container');

    // State Variables
    let noClickCount = 0;
    let yesScale = 1.0;
    let isConfettiRunning = false;

    // Content Lists based on "No" click count
    const dialogueMessages = [
        "Psst... I have a very important question for you! 🥺",
        "Oh no... you clicked the wrong button! Try again! 🥺",
        "Wait... are you sure? Please think about it carefully! 🔫",
        "I'm not asking again... Say YES! 😤",
        "Where are you going?! Click the YES button! 🏃💨",
        "Haha, you can't click 'No' anymore! Just say YES! 😂"
    ];

    const headlines = [
        "Will you be my Valentine? 💖",
        "Wait, are you sure? 🥺",
        "Please think about it! 🔫",
        "Seriously, be my Valentine! 😤",
        "No escaping! 🏃‍♀️",
        "Just say YES! 💕"
    ];

    const images = [
        "assets/pleading.png",
        "assets/pleading.png",
        "assets/gunpoint.png",
        "assets/gunpoint.png",
        "assets/gunpoint.png",
        "assets/gunpoint.png"
    ];

    // Generate Floating Heart Particles in Background
    function createBackgroundHearts() {
        const heartCount = 15;
        for (let i = 0; i < heartCount; i++) {
            createHeart();
        }
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        
        // Random styling properties
        const size = Math.random() * 20 + 15; // 15px to 35px
        const left = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 8; // 0s to 8s
        const duration = Math.random() * 5 + 6; // 6s to 11s
        
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${left}%`;
        heart.style.animationDelay = `${delay}s`;
        heart.style.animationDuration = `${duration}s`;
        
        // Handle heart shape pseudo-elements sizes
        heart.style.setProperty('--heart-size', `${size}px`);
        
        particlesContainer.appendChild(heart);
        
        // Remove and recreate when animation loops
        heart.addEventListener('animationend', () => {
            heart.remove();
            createHeart();
        });
    }

    createBackgroundHearts();

    // Trigger Card Shake Animation
    function triggerCardShake() {
        mainCard.classList.add('shake');
        setTimeout(() => {
            mainCard.classList.remove('shake');
        }, 500);
    }

    // Runaway Logic: Reposition "No" button randomly
    function runawayNoButton() {
        const padding = 20;
        const btnWidth = btnNo.offsetWidth || 120;
        const btnHeight = btnNo.offsetHeight || 60;
        
        // Calculate max boundaries to keep button completely inside the viewport
        const maxX = window.innerWidth - btnWidth - padding;
        const maxY = window.innerHeight - btnHeight - padding;
        
        // Generate random coordinates
        let newX = Math.random() * maxX;
        let newY = Math.random() * maxY;
        
        // Make sure it doesn't spawn exactly under the user's cursor
        // Let's check current cursor coordinates if we have a mouse event,
        // or just offset it by a minimum distance from the button's current position.
        newX = Math.max(padding, Math.min(newX, maxX));
        newY = Math.max(padding, Math.min(newY, maxY));
        
        btnNo.style.left = `${newX}px`;
        btnNo.style.top = `${newY}px`;
    }

    // "No" Button Interactions
    function handleNoInteraction(event) {
        noClickCount++;
        
        // 1st and 2nd click behavior
        if (noClickCount < 3) {
            triggerCardShake();
            
            // Update Text, Dialogue, and Image based on click count
            const stateIdx = Math.min(noClickCount, dialogueMessages.length - 1);
            dialogueContent.innerText = dialogueMessages[stateIdx];
            headlineText.innerText = headlines[stateIdx];
            mainImage.src = images[stateIdx];
            
            // Expand YES button
            yesScale += 0.35;
            btnYes.style.transform = `scale(${yesScale})`;
            btnYes.style.fontSize = `${1.25 + (noClickCount * 0.15)}rem`;
            btnYes.style.padding = `${16 + (noClickCount * 4)}px ${28 + (noClickCount * 8)}px`;
            
        } else {
            // 3rd click and beyond: RUNAWAY
            if (!btnNo.classList.contains('runaway')) {
                // Initialize runaway state
                btnNo.classList.add('runaway');
                runawayNoButton();
                
                // Add event listeners for both mouseover (desktop) and touchstart (mobile)
                btnNo.addEventListener('mouseover', runawayNoButton);
                btnNo.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    runawayNoButton();
                });
            } else {
                runawayNoButton();
            }
            
            // Update to final threat / funny status messages
            const stateIdx = Math.min(noClickCount, dialogueMessages.length - 1);
            dialogueContent.innerText = dialogueMessages[stateIdx];
            headlineText.innerText = headlines[stateIdx];
            mainImage.src = images[stateIdx];
            
            // Keep expanding YES button
            yesScale += 0.25;
            btnYes.style.transform = `scale(${yesScale})`;
        }
    }

    btnNo.addEventListener('click', handleNoInteraction);

    // "Yes" Button Click Interaction
    btnYes.addEventListener('click', () => {
        // Success state changes
        mainImage.src = "assets/celebrate.png";
        headlineText.innerText = "Yay! Best decision ever! 💖";
        dialogueContent.innerText = "You made me the happiest person! Can't wait for Feb 14th! 🌹🎉";
        
        // Hide buttons
        buttonContainer.style.display = 'none';
        
        // Put a sweet pulse animation on the main image
        mainImage.classList.add('pulse-img');
        
        // Shake card once for impact
        triggerCardShake();
        
        // Trigger Canvas Confetti
        startConfetti();
    });

    // Custom Canvas Confetti Logic
    function startConfetti() {
        confettiCanvas.style.display = 'block';
        const ctx = confettiCanvas.getContext('2d');
        let width = (confettiCanvas.width = window.innerWidth);
        let height = (confettiCanvas.height = window.innerHeight);

        // Adjust on resize
        window.addEventListener('resize', () => {
            width = confettiCanvas.width = window.innerWidth;
            height = confettiCanvas.height = window.innerHeight;
        });

        const particles = [];
        const colors = [
            '#FF2E93', // Neon Pink
            '#FF8A00', // Gold orange
            '#FF0055', // Rose red
            '#FFFFFF', // White
            '#FFD700', // Gold
            '#EC4899'  // Pink-500
        ];

        // Create Confetti Particles
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height - height, // Spawn above screen
                r: Math.random() * 6 + 4, // Particle size
                d: Math.random() * height,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.random() * 10 - 5,
                tiltAngleIncremental: Math.random() * 0.07 + 0.02,
                tiltAngle: 0
            });
        }

        isConfettiRunning = true;

        function draw() {
            if (!isConfettiRunning) return;
            ctx.clearRect(0, 0, width, height);

            particles.forEach((p, index) => {
                p.tiltAngle += p.tiltAngleIncremental;
                p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
                p.x += Math.sin(p.tiltAngle);
                p.tilt = Math.sin(p.tiltAngle - index / 3) * 15;

                // Draw single confetti particle
                ctx.beginPath();
                ctx.lineWidth = p.r;
                ctx.strokeStyle = p.color;
                ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
                ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
                ctx.stroke();

                // If particle reaches bottom, recycle it to top
                if (p.y > height) {
                    particles[index] = {
                        x: Math.random() * width,
                        y: -20,
                        r: p.r,
                        d: p.d,
                        color: p.color,
                        tilt: p.tilt,
                        tiltAngleIncremental: p.tiltAngleIncremental,
                        tiltAngle: p.tiltAngle
                    };
                }
            });

            requestAnimationFrame(draw);
        }

        draw();
    }
});
