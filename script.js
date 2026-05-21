document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e) {

      e.preventDefault();

      const target = document.querySelector(this.getAttribute('href'));

      if(target){

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

      }

    });

  });



  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(
    '.section-header, .experience-card, .menu-item, .review-card, .story-content, .story-image, .cta'
  );


  const revealOnScroll = () => {

    const triggerBottom = window.innerHeight * 0.88;

    revealElements.forEach(el => {

      const elementTop = el.getBoundingClientRect().top;

      if(elementTop < triggerBottom){

        el.classList.add('active');

      }

    });

  };


  window.addEventListener('scroll', revealOnScroll);

  revealOnScroll();



  // FLOATING IMAGE PARALLAX

  const heroImage = document.querySelector('.hero-main-img');

  window.addEventListener('scroll', () => {

    const scrollY = window.scrollY;

    heroImage.style.transform =
      `translateY(${scrollY * 0.05}px)`;

  });t