/* ===========================
   Particle Background Canvas
   =========================== */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: undefined, y: undefined };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Mouse interaction
        if (mouse.x !== undefined) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                this.x -= dx * 0.01;
                this.y -= dy * 0.01;
            }
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.fill();
    }
}

function initParticles() {
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                const opacity = (1 - dist / 150) * 0.12;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===========================
   Scroll Reveal (multiple types)
   =========================== */
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right').forEach((el) => {
    revealObserver.observe(el);
});

/* ===========================
   Typing Animation (optional if element exists)
   =========================== */
const typedTextEl = document.getElementById('typedText');
if (typedTextEl) {
    const phrases = [
        'Software Developer',
        'Backend Engineer',
        'API Architect',
        'IRCTC Platform Builder',
        'Java Specialist',
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }
    setTimeout(type, 1000);
}

/* ===========================
   Animated Counters (optional if stats exist)
   =========================== */
function animateCounters() {
    document.querySelectorAll('.stat-number[data-count]').forEach((el) => {
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = current + '+';
        }, 50);
    });

    document.querySelectorAll('.stat-number[data-text]').forEach((el) => {
        const text = el.getAttribute('data-text');
        let i = 0;
        const timer = setInterval(() => {
            i++;
            if (i > text.length) {
                clearInterval(timer);
                return;
            }
            el.textContent = text.substring(0, i);
        }, 80);
    });
}

const heroStatsEl = document.querySelector('.hero-stats');
if (heroStatsEl) {
    const heroObserver = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                heroObserver.disconnect();
            }
        },
        { threshold: 0.5 }
    );
    heroObserver.observe(heroStatsEl);
}

/* ===========================
   3D Tilt Effect on Image
   =========================== */
function initTiltEffect(element, intensity = 15) {
    if (!element) return;
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -intensity;
        const rotateY = ((x - centerX) / centerX) * intensity;
        const target = element.querySelector('.hero-image-frame') || element.querySelector('.mosaic-main');
        if (target) target.style.transform =
            `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    element.addEventListener('mouseleave', () => {
        const target = element.querySelector('.hero-image-frame') || element.querySelector('.mosaic-main');
        if (target) target.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    });
}

initTiltEffect(document.getElementById('heroImageWrapper'), 12);
initTiltEffect(document.querySelector('.about-image-mosaic'), 8);

/* ===========================
   Animated Skill Bars
   =========================== */
const skillBarObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                    bar.classList.add('animated');
                });
                skillBarObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.3 }
);

document.querySelectorAll('.skills-categories').forEach((el) => {
    skillBarObserver.observe(el);
});

/* ===========================
   Experience Tabs
   =========================== */
document.querySelectorAll('.exp-nav-item').forEach((item) => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.exp-nav-item').forEach((n) => n.classList.remove('active'));
        document.querySelectorAll('.exp-panel').forEach((p) => p.classList.remove('active'));

        item.classList.add('active');
        const panelId = item.getAttribute('data-exp');
        document.getElementById(panelId).classList.add('active');
    });
});

/* ===========================
   Navbar — Scroll & Active Link
   =========================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[data-section]');

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const rawId = entry.target.getAttribute('id');
                const activeSection = rawId === 'experience' ? 'about' : rawId;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.dataset.section === activeSection);
                });
            }
        });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

/* ===========================
   Mobile Nav Toggle
   =========================== */
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => navLinksEl.classList.toggle('open'));
navLinksEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

/* ===========================
   Resume Open in New Tab + Auto Download
   =========================== */
document.querySelectorAll('[data-resume-download]').forEach((link) => {
    link.addEventListener('click', () => {
        const downloadUrl = link.getAttribute('data-resume-download');
        if (!downloadUrl) return;
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = downloadUrl;
        document.body.appendChild(iframe);
        setTimeout(() => {
            if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 15000);
    });
});

/* ===========================
   Theme Toggle
   =========================== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

function applyTheme() {
    if (localStorage.getItem('portfolio-theme') === 'light') {
        document.body.classList.add('light');
        themeIcon.className = 'bx bx-sun';
    } else {
        document.body.classList.remove('light');
        themeIcon.className = 'bx bx-moon';
    }
}
applyTheme();

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
    themeIcon.className = isLight ? 'bx bx-sun' : 'bx bx-moon';
});

/* ===========================
   GitHub Calendar
   =========================== */
const calendarEl = document.querySelector('.calendar');
const githubUsername = 'avanishmani';

if (typeof GitHubCalendar === 'function') {
    const calendarSelector = '.calendar';

    GitHubCalendar(calendarSelector, githubUsername, {
        responsive: true,
        tooltips: true,
        proxy: (user) => {
            return fetch(`https://api.bloggify.net/gh-calendar/?username=${user}`)
                .then(r => {
                    if (!r.ok) throw new Error('Calendar proxy error');
                    return r.text();
                });
        }
    }).then(() => {
        fetch(`https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`)
            .then(response => {
                if (!response.ok) throw new Error('Contributions API error');
                return response.json();
            })
            .then(data => {
                const total = (data.total && typeof data.total.lastYear === 'number') ? data.total.lastYear : 0;
                const days = Array.isArray(data.contributions) ? [...data.contributions] : [];

                let currentStreak = 0;
                let longestStreak = 0;
                let tempStreak = 0;

                days.sort((a, b) => new Date(a.date) - new Date(b.date));

                const today = new Date().toISOString().split('T')[0];

                days.forEach(day => {
                    if (day.count > 0) {
                        tempStreak++;
                        if (tempStreak > longestStreak) longestStreak = tempStreak;
                    } else if (day.date !== today) {
                        tempStreak = 0;
                    }

                    if (day.date === today) {
                        currentStreak = tempStreak;
                    }
                });

                const statsCols = document.querySelectorAll(`${calendarSelector} .contrib-column`);
                if (statsCols.length >= 3) {
                    const totalEl = statsCols[0].querySelector('.contrib-number');
                    if (totalEl) totalEl.textContent = `${total} total`;

                    const longestEl = statsCols[1].querySelector('.contrib-number');
                    const longestRange = statsCols[1].querySelectorAll('.text-muted')[1];
                    if (longestEl) longestEl.textContent = `${longestStreak} days`;
                    if (longestRange) longestRange.textContent = 'Last year';

                    const currentEl = statsCols[2].querySelector('.contrib-number');
                    const currentRange = statsCols[2].querySelectorAll('.text-muted')[1];
                    if (currentEl) currentEl.textContent = `${currentStreak} days`;
                    if (currentRange) currentRange.textContent = 'Active streak';
                }
            })
            .catch(err => console.error('Error fetching contribution stats:', err));
    }).catch(() => {
        if (calendarEl) {
            calendarEl.innerHTML = `<img src="https://ghchart.rshah.org/00d4ff/${githubUsername}" alt="${githubUsername} GitHub Contributions" style="width: 100%; height: auto;" />`;
        }
    });
} else if (calendarEl) {
    calendarEl.innerHTML = `<img src="https://ghchart.rshah.org/00d4ff/${githubUsername}" alt="${githubUsername} GitHub Contributions" style="width: 100%; height: auto;" />`;
}

/* ===========================
   Contact Form Submission
   =========================== */
$('#email_form').submit((e) => {
    e.preventDefault();
    $('#submit').prop('disabled', true);

    let data = {
        name: $('#name').val(),
        email: $('#email').val(),
        message: $('#message').val(),
        _captcha: false,
        _next: '',
    };
    if ($('#subject').val()) data.subject = $('#subject').val();

    $.ajax({
        method: 'POST',
        url: 'https://formsubmit.co/avanishmanitripathi@gmail.com',
        accepts: 'application/json',
        data: data,
    })
        .done(() => {
            showModal('Thank you for reaching out! I will get back to you as soon as possible.');
            $('#email_form').trigger('reset');
        })
        .fail(() => {
            showModal('Something went wrong. Please try again or email me directly.');
        })
        .always(() => {
            $('#submit').prop('disabled', false);
        });
});

function showModal(msg) {
    document.getElementById('popup-message').textContent = msg;
    document.getElementById('popupModal').classList.add('show');
}

/* ===========================
   Smooth Scroll
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ===========================
   Parallax on Scroll (subtle)
   =========================== */
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('.mesh-gradient').forEach((el, i) => {
        const speed = 0.03 + i * 0.02;
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });
});
