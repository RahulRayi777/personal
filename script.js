// Main apology message in English
const apologyText = `Sweety,

I know I messed up... and I'm really sorry.

If my words hurt you, please forgive me.

Sometimes I speak without thinking,
and I forget how much your feelings matter to me.

I need to realize how important you are to me,
and how much you mean to my life.

I promise to do better...
To listen more, to understand more,
and to never let my words hurt you again.

I won't hurt your heart again.
I'll protect it like the precious thing it is.

You mean everything to me, Swarna. 💖`;

// DOM Elements
const typingTextElement = document.getElementById('typingText');
const tapInstructionElement = document.getElementById('tapInstruction');
const innerBoxElement = document.getElementById('innerBox');
const finalMessageElement = document.getElementById('finalMessage');
const outerBoxElement = document.querySelector('.outer-box');
const floatingHeartsContainer = document.getElementById('floatingHearts');
const acceptanceSectionElement = document.getElementById('acceptanceSection');
const acceptButtonElement = document.getElementById('acceptButton');
const acceptanceMessageElement = document.getElementById('acceptanceMessage');
const confettiContainer = document.getElementById('confettiContainer');
const musicToggleButton = document.getElementById('musicToggle');
const daysCounterElement = document.getElementById('counterValue');
const cursorSparklesContainer = document.getElementById('cursorSparkles');
const loveMeterFill = document.getElementById('loveMeterFill');
const captureButton = document.getElementById('captureButton');
const surpriseButton = document.getElementById('surpriseButton');
const surpriseMessageElement = document.getElementById('surpriseMessage');

let typingIndex = 0;
let isTypingComplete = false;
let innerBoxOpened = false;
let apologyAccepted = false;
let musicPlaying = false;
let audioContext = null;
let oscillator = null;

// Typing Animation
function typeText() {
    if (typingIndex < apologyText.length) {
        typingTextElement.textContent += apologyText.charAt(typingIndex);
        typingIndex++;
        
        // Variable speed for more natural typing
        const speed = Math.random() * 50 + 30; // 30-80ms per character
        setTimeout(typeText, speed);
    } else {
        // Typing complete
        isTypingComplete = true;
        typingTextElement.classList.add('done');
        
        // Show tap instruction after a brief delay
        setTimeout(() => {
            tapInstructionElement.classList.add('show');
        }, 500);
    }
}

// Handle outer box click to reveal inner message
outerBoxElement.addEventListener('click', function() {
    if (isTypingComplete && !innerBoxOpened) {
        innerBoxOpened = true;
        
        // Hide tap instruction
        tapInstructionElement.style.display = 'none';
        
        // Show inner box
        innerBoxElement.classList.add('show');
        
        // Show final message after inner box animation
        setTimeout(() => {
            finalMessageElement.classList.add('show');
            
            // Show acceptance section after final message
            setTimeout(() => {
                acceptanceSectionElement.classList.add('show');
            }, 1500);
        }, 1000);
        
        // Remove cursor hover effect
        outerBoxElement.style.cursor = 'default';
    }
});

// Handle accept button click
acceptButtonElement.addEventListener('click', function() {
    if (!apologyAccepted) {
        apologyAccepted = true;
        
        // Hide acceptance section
        acceptanceSectionElement.style.display = 'none';
        
        // Create confetti explosion
        createConfettiExplosion();
        
        // Show acceptance message
        setTimeout(() => {
            acceptanceMessageElement.classList.add('show');
        }, 500);
        
        // Create extra floating hearts
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 100);
        }
    }
});

// Create confetti explosion
function createConfettiExplosion() {
    const colors = ['#ff1493', '#ff69b4', '#ffd700', '#ff6347', '#00ff00', '#00bfff', '#ff00ff'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = (Math.random() * 0.5) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 10);
    }
}

// Create floating hearts continuously
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = ['❤️', '💖', '💕', '💗', '💓'][Math.floor(Math.random() * 5)];
    
    // Random horizontal position
    heart.style.left = Math.random() * 100 + '%';
    
    // Random animation duration
    const duration = Math.random() * 4 + 6; // 6-10 seconds
    heart.style.animationDuration = duration + 's';
    
    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    floatingHeartsContainer.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, (duration + 2) * 1000);
}

// Generate floating hearts at intervals
function startFloatingHearts() {
    // Create initial hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingHeart, i * 800);
    }
    
    // Continue creating hearts
    setInterval(createFloatingHeart, 2000);
}

// Music Player functionality
const backgroundMusic = document.getElementById('backgroundMusic');
const musicInfo = document.getElementById('musicInfo');

// Set volume
backgroundMusic.volume = 0.3; // 30% volume for soft background music

musicToggleButton.addEventListener('click', function() {
    if (!musicPlaying) {
        // Try to play music
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Music started successfully
                musicToggleButton.classList.add('playing');
                musicToggleButton.textContent = '🎶';
                musicPlaying = true;
                musicInfo.classList.add('show');
                musicInfo.textContent = '♫ Playing...';
            }).catch(error => {
                // Auto-play was prevented or no audio file found
                console.log('Music playback failed:', error);
                musicInfo.classList.add('show');
                musicInfo.textContent = '⚠️ Add music file';
                musicInfo.style.color = '#ff6b9d';
                
                // Hide warning after 3 seconds
                setTimeout(() => {
                    musicInfo.classList.remove('show');
                }, 3000);
            });
        }
        
    } else {
        // Pause music
        backgroundMusic.pause();
        musicToggleButton.classList.remove('playing');
        musicToggleButton.textContent = '🎵';
        musicPlaying = false;
        musicInfo.classList.remove('show');
    }
});

// Days counter with animation
function updateDaysCounter() {
    // Rotating love messages with different nicknames
    const messages = [
        'I Love You Sweety 💖',
        'I Love You Apple 🍎',
        'I Love U Swarna 💕',
        'I Love You Bangaram ✨'
    ];
    let messageIndex = 0;
    
    setInterval(() => {
        daysCounterElement.textContent = messages[messageIndex];
        messageIndex = (messageIndex + 1) % messages.length;
    }, 3000);
}

// Cursor sparkles effect
let sparkleTimeout;
document.addEventListener('mousemove', function(e) {
    // Update custom cursor position
    document.body.style.setProperty('--cursor-x', e.clientX + 'px');
    document.body.style.setProperty('--cursor-y', e.clientY + 'px');
    
    // Create sparkles occasionally
    if (Math.random() > 0.9) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    
    const tx = (Math.random() - 0.5) * 100;
    const ty = (Math.random() - 0.5) * 100;
    sparkle.style.setProperty('--tx', tx + 'px');
    sparkle.style.setProperty('--ty', ty + 'px');
    
    cursorSparklesContainer.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Capture button functionality
captureButton.addEventListener('click', function() {
    // Create a flash effect
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.background = 'white';
    flash.style.opacity = '0.8';
    flash.style.zIndex = '99999';
    flash.style.pointerEvents = 'none';
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.style.transition = 'opacity 0.5s';
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 500);
    }, 100);
    
    // Show message
    alert('📸 This beautiful moment is now saved in our hearts forever! 💖');
});

// Surprise button functionality
surpriseButton.addEventListener('click', function() {
    surpriseMessageElement.classList.add('show');
    
    // Create extra special effects
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 50);
    }
});

// Close surprise message on click
surpriseMessageElement.addEventListener('click', function() {
    surpriseMessageElement.classList.remove('show');
});

// Initialize everything when page loads
window.addEventListener('load', function() {
    // Start typing animation after a brief delay
    setTimeout(() => {
        typeText();
    }, 1000);
    
    // Start floating hearts
    startFloatingHearts();
    
    // Start days counter
    updateDaysCounter();
});

// Prevent accidental double-tap zoom on mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Love Coupons Generator
const loveCoupons = [
    "🎬 Will you come with me to the movies? 🍿",
    "🚗 Let's go to Vijayawada together! 🎆",
    "🍽️ One home-cooked meal of your choice - Made with extra love!",
    "☕ Coffee date at your favorite place! ❤️",
    "🎉 Let's plan a surprise trip together! ✈️",
    "🛋️ Sleep in late - I'll handle everything in the morning!",
    "🛍️ Shopping spree - Within budget, but no complaints!",
    "🎂 Surprise date night - Planned entirely by me!",
    "🎶 I'll sing your favorite song - Even if I'm terrible at it!",
    "💌 Love letter - A handwritten note just for you!",
    "☕ Breakfast in bed - Your favorite, served with love!",
    "🧡 Hug on demand - Unlimited hugs, anytime, anywhere!",
    "🌻 Flower delivery - Fresh flowers just because!",
    "📸 Photoshoot day - I'll be your personal photographer!",
    "🎮 Game night - Play anything you want, I won't complain!",
    "🥰 Compliment marathon - 100 reasons why you're amazing!",
    "💃 Dance together - Even if we both have two left feet!",
    "✨ Day off from chores - I'll do all your chores for a day!",
    "💖 Unlimited sorry pass - Get out of trouble free card!",
    "🍝 Let's try that restaurant you've been wanting to go! 🍴",
    "🌙 Late night long drive with your favorite music! 🎵"
];

const couponGeneratorBtn = document.getElementById('couponGeneratorBtn');
const couponCard = document.getElementById('couponCard');
const couponContent = document.getElementById('couponContent');
const couponCloseBtn = document.getElementById('couponCloseBtn');

couponGeneratorBtn.addEventListener('click', function() {
    const randomCoupon = loveCoupons[Math.floor(Math.random() * loveCoupons.length)];
    couponContent.textContent = randomCoupon;
    couponCard.classList.add('show');
    
    // Create hearts effect
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createFloatingHeart(), i * 80);
    }
});

couponCloseBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    couponCard.classList.remove('show');
});

// Close coupon when clicking outside
couponCard.addEventListener('click', function(e) {
    if (e.target === couponCard) {
        couponCard.classList.remove('show');
    }
});

// Virtual Hug Feature
const virtualHugBtn = document.getElementById('virtualHugBtn');
const hugOverlay = document.getElementById('hugOverlay');

virtualHugBtn.addEventListener('click', function() {
    hugOverlay.classList.add('show');
    
    // Create extra hearts during hug
    for (let i = 0; i < 15; i++) {
        setTimeout(() => createFloatingHeart(), i * 80);
    }
    
    // Hide overlay after animation
    setTimeout(() => {
        hugOverlay.classList.remove('show');
    }, 2000);
});

// Animated Blooming Rose
const animatedRose = document.getElementById('animatedRose');
const roseContainer = document.getElementById('roseContainer');
let roseHasBloomed = false;

// Bloom on scroll
window.addEventListener('scroll', function() {
    if (!roseHasBloomed) {
        const scrollPosition = window.scrollY;
        // Bloom after scrolling 200px
        if (scrollPosition > 200) {
            animatedRose.classList.add('bloomed');
            roseHasBloomed = true;
            
            // Create hearts when rose blooms
            for (let i = 0; i < 10; i++) {
                setTimeout(() => createFloatingHeart(), i * 100);
            }
        }
    }
});

// Also bloom on click
roseContainer.addEventListener('click', function() {
    if (!animatedRose.classList.contains('bloomed')) {
        animatedRose.classList.add('bloomed');
        roseHasBloomed = true;
        
        // Create hearts when clicked
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createFloatingHeart(), i * 100);
        }
    } else {
        // If already bloomed, create sparkle effect
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.textContent = ['✨', '⭐', '💫'][Math.floor(Math.random() * 3)];
                sparkle.style.left = roseContainer.offsetLeft + Math.random() * 80 + 'px';
                sparkle.style.top = roseContainer.offsetTop + Math.random() * 80 + 'px';
                
                const tx = (Math.random() - 0.5) * 100;
                const ty = (Math.random() - 0.5) * 100;
                sparkle.style.setProperty('--tx', tx + 'px');
                sparkle.style.setProperty('--ty', ty + 'px');
                
                cursorSparklesContainer.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    }
});

// Auto-bloom after 3 seconds if not scrolled
setTimeout(() => {
    if (!roseHasBloomed) {
        animatedRose.classList.add('bloomed');
        roseHasBloomed = true;
    }
}, 3000);
