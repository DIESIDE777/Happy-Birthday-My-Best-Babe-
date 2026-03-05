const slidesData = [
    {
        image: 'images/1.jpg',
        text: 'สุขสันต์วันเกิดนะจ๊ะคนดี 🎂 ของขวัญที่ล้ำค่าที่สุดคือการได้มีเธออยู่ข้างๆ'
    },
    {
        image: 'images/2.jpg',
        text: 'ขอให้ปีนี้เป็นปีที่สดใสเหมือนรอยยิ้มของเธอนะ ✨'
    },
    {
        image: 'images/3.jpg',
        text: 'ขอบคุณที่คอยเป็นกำลังใจให้กันเสมอมา รักเธอที่สุดเลย 💕'
    },
    {
        image: 'images/4.jpg',
        text: 'วันนี้เป็นวันของเธอ ขอให้มีความสุขที่สุดในโลกเลยนะ! 🌟'
    },
    {
        image: 'images/5.jpg',
        text: 'ขอให้ทุกความฝันของเธอเป็นจริง และมีความสุขในทุกๆ วันนะ 🌈'
    },
    {
        image: 'images/6.jpg',
        text: 'ขอบคุณที่เป็นความสุขในทุกวันของเค้า อยู่ด้วยกันไปนานๆ นะจ๊ะ 💖'
    },
    {
        image: 'images/7.jpg',
        text: 'รักเธอมากกว่าวันแรกที่เจอ และจะรักเพิ่มขึ้นในทุกๆ วัน สุขสันต์วันเกิดครับ ❤️'
    },
    {
        type: 'proposal',
        text: 'ตั้งแต่วันแรกที่เจอเธอ หัวใจเต้นแรงไม่เคยหยุด...\nเธอคือคนที่ทำให้ทุกวันมีความหมาย\nและวันนี้ ในวันพิเศษของเธอ\nอยากจะบอกว่า...',
        question: 'เธอจะเป็นแฟนเค้าได้ไหม? 💍'
    }
];

let currentSlide = 0;
const slidesContainer = document.getElementById('slides-container');
const progress = document.getElementById('progress');
const particlesContainer = document.getElementById('particles-container');
const sparklesContainer = document.getElementById('sparkles');
const dotsContainer = document.getElementById('slide-dots');
const counterEl = document.getElementById('slide-counter');

// ===== Initialize Slides =====
function initSlides() {
    slidesData.forEach((slide, index) => {
        const slideDiv = document.createElement('div');
        slideDiv.classList.add('slide');
        if (index === 0) slideDiv.classList.add('active');

        if (slide.type === 'proposal') {
            slideDiv.classList.add('proposal-slide');
            slideDiv.innerHTML = `
                <div class="slide-card proposal-card">
                    <div class="proposal-icon">💌</div>
                    <p class="proposal-text">${slide.text.replace(/\n/g, '<br>')}</p>
                    <h2 class="proposal-question">${slide.question}</h2>
                    <div class="proposal-buttons">
                        <button class="proposal-btn yes-btn" id="yes-btn">ตกลง 💕</button>
                        <button class="proposal-btn no-btn" id="no-btn">ขอคิดก่อน 🤔</button>
                    </div>
                    <div class="proposal-result" id="proposal-result"></div>
                </div>
            `;
        } else {
            slideDiv.innerHTML = `
                <div class="slide-card">
                    <img src="${slide.image}" alt="Birthday Slide ${index + 1}" class="slide-img">
                    <p class="slide-text">${slide.text}</p>
                </div>
            `;
        }
        slidesContainer.appendChild(slideDiv);

        // Create dot
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlides();
        });
        dotsContainer.appendChild(dot);
    });
    updateProgress();
    updateCounter();
}

function updateSlides() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });

    updateProgress();
    updateCounter();
}

function updateProgress() {
    const percent = ((currentSlide + 1) / slidesData.length) * 100;
    progress.style.width = percent + '%';
}

function updateCounter() {
    counterEl.textContent = `${currentSlide + 1} / ${slidesData.length}`;
}

// ===== Controls =====
document.getElementById('next-btn').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slidesData.length;
    updateSlides();
});

document.getElementById('prev-btn').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slidesData.length) % slidesData.length;
    updateSlides();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (document.getElementById('slideshow').classList.contains('hidden')) return;
    if (e.key === 'ArrowRight') {
        currentSlide = (currentSlide + 1) % slidesData.length;
        updateSlides();
    } else if (e.key === 'ArrowLeft') {
        currentSlide = (currentSlide - 1 + slidesData.length) % slidesData.length;
        updateSlides();
    }
});

// Start button
document.getElementById('start-btn').addEventListener('click', () => {
    const landing = document.getElementById('landing');
    landing.style.opacity = '0';
    landing.style.transform = 'scale(0.95)';
    landing.style.transition = 'all 0.6s ease';

    setTimeout(() => {
        landing.classList.add('hidden');
        document.getElementById('slideshow').classList.remove('hidden');
        document.getElementById('slideshow').style.display = 'flex';
        document.getElementById('slideshow').style.opacity = '1';
    }, 500);

    // Try to play music
    const music = document.getElementById('bg-music');
    music.play().catch(e => console.log("Auto-play blocked"));
});

// ===== Heart Particles =====
const heartEmojis = ['💕', '💖', '💗', '💓', '🩷', '♥️', '🌸'];

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 4 + 4 + 's';
    heart.style.fontSize = Math.random() * 16 + 12 + 'px';

    particlesContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);

// ===== Sparkles =====
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDuration = Math.random() * 2 + 1 + 's';
    sparkle.style.animationDelay = Math.random() * 2 + 's';

    sparklesContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

setInterval(createSparkle, 200);

// ===== Music Toggle =====
const musicBtn = document.getElementById('music-toggle');
const music = document.getElementById('bg-music');
const musicWave = document.querySelector('.music-wave');
let isPlaying = false;

// Auto-play music on page load
music.volume = 0.4;
music.play().then(() => {
    isPlaying = true;
    musicWave.classList.remove('paused');
}).catch(e => {
    musicWave.classList.add('paused');
    // Fallback: play on first user interaction
    document.addEventListener('click', function playOnce() {
        music.play();
        isPlaying = true;
        musicWave.classList.remove('paused');
        document.removeEventListener('click', playOnce);
    }, { once: true });
});

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
        music.pause();
        musicWave.classList.add('paused');
    } else {
        music.play();
        musicWave.classList.remove('paused');
    }
    isPlaying = !isPlaying;
});

// ===== Touch Swipe Support =====
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    if (document.getElementById('slideshow').classList.contains('hidden')) return;
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0) {
            currentSlide = (currentSlide + 1) % slidesData.length;
        } else {
            currentSlide = (currentSlide - 1 + slidesData.length) % slidesData.length;
        }
        updateSlides();
    }
}, { passive: true });

// ===== Proposal Buttons =====
function setupProposal() {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const result = document.getElementById('proposal-result');

    if (yesBtn) {
        yesBtn.addEventListener('click', () => {
            result.innerHTML = `
                <div class="result-yes">
                    <h2 class="result-title">ยินดีมากเลย! 🥹💕</h2>
                    <p class="result-text">ขอบคุณที่ให้โอกาส จะรักและดูแลเธอตลอดไปนะ</p>
                    <div class="result-hearts">💖💗💕💓💝</div>
                </div>
            `;
            result.style.display = 'block';
            yesBtn.style.display = 'none';
            noBtn.style.display = 'none';
            launchConfetti();
        });
    }

    if (noBtn) {
        noBtn.addEventListener('mouseover', () => {
            // ปุ่ม "ขอคิดก่อน" จะหนีเมาส์ 😆
            const maxX = window.innerWidth - noBtn.offsetWidth - 50;
            const maxY = window.innerHeight - noBtn.offsetHeight - 50;
            const randomX = Math.floor(Math.random() * maxX);
            const randomY = Math.floor(Math.random() * maxY);
            noBtn.style.position = 'fixed';
            noBtn.style.left = randomX + 'px';
            noBtn.style.top = randomY + 'px';
            noBtn.style.zIndex = '9999';
        });

        noBtn.addEventListener('click', () => {
            result.innerHTML = `
                <div class="result-thinking">
                    <p class="result-text">ไม่เป็นไรนะ ใช้เวลาได้เลย... แต่คำตอบคือ "ตกลง" นะ 😜💕</p>
                </div>
            `;
            result.style.display = 'block';
        });
    }
}

// ===== Confetti =====
function launchConfetti() {
    const colors = ['#ff6b8a', '#ff8fab', '#ffb3c6', '#ffd6e0', '#f4568c', '#d4a373', '#fff0f3'];
    const confettiCount = 150;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                z-index: 10000;
                pointer-events: none;
                animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }, i * 20);
    }
}

// Add confetti keyframes
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
`;
document.head.appendChild(confettiStyle);

// ===== Initialize =====
initSlides();
setupProposal();
