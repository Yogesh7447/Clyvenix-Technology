 




//  const images = ["d1.image.jpg","img2.png","p2.jpg","ccc.jpg"]; // अपनी इमेजेस डालें
//  let index = 0;

//  function changeBackground() {
//      const hero = document.querySelector('.hero');
//      hero.style.backgroundImage = `url('${images[index]}')`;
//      hero.style.backgroundSize = "100%"; // यहाँ ज़ूम आउट कंट्रोल करें
//      hero.style.backgroundPosition = "center";
//      hero.style.backgroundRepeat = "no-repeat";
//     index = (index + 1) % images.length;
// }

// // // हर 2 सेकंड में इमेज चेंज करें
// setInterval(changeBackground, 3000);

//  // पहली इमेज तुरंत लोड करें
// changeBackground();

// /*------*/






























document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Hamburger menu toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navItems = document.querySelectorAll('.nav-links a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slide-prev');
    const nextBtn = document.querySelector('.slide-next');
    
    let currentSlideIndex = 0;

    // Function to change slide
    function changeSlide(direction) {
        slides[currentSlideIndex].classList.remove('active');
        if (direction === 'next') {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        } else if (direction === 'prev') {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        }
        slides[currentSlideIndex].classList.add('active');
    }

    // Auto slide every 4 seconds
    let autoSlide = setInterval(() => changeSlide('next'), 4000);

    // Manual slide controls
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            clearInterval(autoSlide);
            changeSlide('prev');
            autoSlide = setInterval(() => changeSlide('next'), 4000);
        });

        nextBtn.addEventListener('click', () => {
            clearInterval(autoSlide);
            changeSlide('next');
            autoSlide = setInterval(() => changeSlide('next'), 4000);
        });
    }

    // Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.classList.add('sticky-header');
        } else {
            header.classList.remove('sticky-header');
        }
    });
});

































































 
 







 









