
document.addEventListener('DOMContentLoaded', function() {
    // Initialize skill sliders
    initSkillSliders();
    
    // Animate hero text
    animateHeroText();
    
    // Section animations
    animateSections();
    
    // Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-section');
            }
        });
    }, observerOptions);
document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});
function animateAboutText() {
    const paragraphs = document.querySelectorAll('#about p');
    
    paragraphs.forEach((para, index) => {
        const text = para.textContent;
        para.textContent = '';
        para.style.opacity = '1';
        
        let i = 0;
        const speed = 20; // typing speed in ms
        const delay = index * 800; // delay between paragraphs
        
        setTimeout(() => {
            const typeWriter = () => {
                if (i < text.length) {
                    para.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, speed);
                }
            };
            typeWriter();
        }, delay);
    });
}

function animateHeroText() {
const heroText = document.querySelector('#home h1');
    const heroSubtext = document.querySelector('#home p');
    const heroButtons = document.querySelector('#home .flex');
    // Typewriter effect for alternating text
    const heroSubtitle = document.querySelector('#home h3');
    const sentences = [
        "From a single click to a seamless system, I design the complete experience.",
        " Let's build the website you've been imagining, one that looks stunning and actually works.", 
        "Building more than websites; crafting the digital foundations for tomorrow's brands."
    ];
let currentSentence = 0;
    let isDeleting = false;
    let text = '';
    let typingSpeed = 100;
    
    function typeWriter() {
        const currentText = sentences[currentSentence];
        
        if (isDeleting) {
            text = currentText.substring(0, text.length - 1);
            typingSpeed = 50;
        } else {
            text = currentText.substring(0, text.length + 1);
            typingSpeed = 100;
        }
        heroSubtitle.innerHTML = text + '<span class="cursor">|</span>';
if (!isDeleting && text === currentText) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && text === '') {
            isDeleting = false;
            currentSentence = (currentSentence + 1) % sentences.length;
            typingSpeed = 500;
        }
        
        setTimeout(typeWriter, typingSpeed);
    }
    // Start animations
    setTimeout(() => {
        typeWriter();
        animateAboutText();
heroSubtitle.style.opacity = '1';
        heroSubtitle.style.transform = 'translateY(0)';
// Animate subtext and buttons
        heroSubtext.style.opacity = '1';
        heroSubtext.style.transform = 'translateY(0)';
        heroButtons.style.opacity = '1';
        heroButtons.style.transform = 'translateY(0)';
    }, 800);
}
function animateSections() {
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
    });
}
function initSkillSliders() {
    // Clone the slider items for infinite effect
    const slider1 = document.getElementById('slider1');
    const slider2 = document.getElementById('slider2');
    
    // Only clone if elements exist and we're not on mobile
    if (slider1 && slider2 && window.innerWidth > 768) {
        const items1 = slider1.innerHTML;
        const items2 = slider2.innerHTML;
        
        slider1.innerHTML += items1;
        slider2.innerHTML += items2;
    }
    
    // Adjust animation speed on mobile
    if (window.innerWidth <= 768) {
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 768px) {
                #slider1, #slider2 {
                    animation-duration: 30s !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add event listeners for hover effects
    document.querySelectorAll('.skill-icon').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            const track = icon.closest('.skills-track');
            if (track) {
                track.style.animationPlayState = 'paused';
            }
        });
        
        icon.addEventListener('mouseleave', () => {
            const track = icon.closest('.skills-track');
            if (track) {
                track.style.animationPlayState = 'running';
            }
        });
    });
}
function initFloatingElements() {
    const container = document.getElementById('floatingElements');
    
    // Create floating divs
    for (let i = 0; i < 12; i++) {
        const element = document.createElement('div');
        element.className = 'absolute rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20';
        element.style.width = `${Math.random() * 100 + 50}px`;
        element.style.height = element.style.width;
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        element.classList.add('floating');
        element.classList.add(`delay-${i % 3}`);
        
        container.appendChild(element);
    }
}