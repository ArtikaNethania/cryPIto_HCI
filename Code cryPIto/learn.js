document.addEventListener('DOMContentLoaded', () => {
    
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');

            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = '0';
                }
            });

            faqItem.classList.toggle('active');
            const answer = faqItem.querySelector('.faq-answer');
            if (faqItem.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });

    

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;

                if (target.classList.contains('learn-title') || target.classList.contains('learn-page-description')) {
                    target.style.animation = 'fadeInFromBottom 1s ease-out forwards';
                } else if (target.classList.contains('faq-h2')) {
                    target.style.animation = 'slideInFromLeft 1s ease-out forwards';
                } else if (target.classList.contains('guides-h2')) {
                    target.style.animation = 'slideInFromRight 1s ease-out forwards';
                } else if (target.classList.contains('tips-h2')) {
                    target.style.animation = 'slideInFromLeft 1s ease-out forwards';
                } else if (target.classList.contains('faq-item')) {
                    target.style.animation = `fadeInScale 0.6s ease-out forwards ${parseFloat(target.dataset.delay)}s`;
                } else if (target.classList.contains('guide-card')) {
                    target.style.animation = `fadeInZoom 0.8s ease-out forwards ${parseFloat(target.dataset.delay)}s`;
                } else if (target.classList.contains('tip-card') || target.classList.contains('portfolio-tip-card')) {
                    target.style.animation = `fadeInScale 0.6s ease-out forwards ${parseFloat(target.dataset.delay)}s`;
                }

                target.classList.add('is-visible');

                observer.unobserve(target);
            }
        });
    };

    const observer = new IntersectionObserver(animateOnScroll, observerOptions);

    const animatableElements = [
        document.querySelector('.learn-title'),
        document.querySelector('.learn-page-description'),
        document.querySelector('.faq-section .faq-h2'),
        ...document.querySelectorAll('.faq-item'),
        document.querySelector('.guides-section .guides-h2'),
        ...document.querySelectorAll('.guide-card'),
        document.querySelector('.tips-section .tips-h2'),
        ...document.querySelectorAll('.tip-card'),
        document.querySelector('.portfolio-tip-card')
    ].filter(el => el !== null);

    let faqItemIndex = 0;
    let guideCardIndex = 0;
    let tipCardIndex = 0;

    animatableElements.forEach((el) => {
        if (el.classList.contains('faq-item')) {
            el.dataset.delay = faqItemIndex * 0.15;
            faqItemIndex++;
        } else if (el.classList.contains('guide-card')) {
            el.dataset.delay = guideCardIndex * 0.2;
            guideCardIndex++;
        } else if (el.classList.contains('tip-card') || el.classList.contains('portfolio-tip-card')) {
            el.dataset.delay = tipCardIndex * 0.15;
            tipCardIndex++;
        }
        observer.observe(el);
    });

    animatableElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight && el.getBoundingClientRect().bottom > 0) {
            if (el.classList.contains('learn-title') || el.classList.contains('learn-page-description')) {
                el.style.animation = 'fadeInFromBottom 1s ease-out forwards';
            } else if (el.classList.contains('faq-h2')) {
                el.style.animation = 'slideInFromLeft 1s ease-out forwards';
            } else if (el.classList.contains('guides-h2')) {
                el.style.animation = 'slideInFromRight 1s ease-out forwards';
            } else if (el.classList.contains('tips-h2')) {
                el.style.animation = 'slideInFromLeft 1s ease-out forwards';
            } else if (el.classList.contains('faq-item')) {
                el.style.animation = `fadeInScale 0.6s ease-out forwards`;
            } else if (el.classList.contains('guide-card')) {
                el.style.animation = `fadeInZoom 0.8s ease-out forwards`;
            } else if (el.classList.contains('tip-card') || el.classList.contains('portfolio-tip-card')) {
                el.style.animation = `fadeInScale 0.6s ease-out forwards`;
            }
            el.classList.add('is-visible');
            observer.unobserve(el);
        }
    });
});