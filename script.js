document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll & Navbar Active State Update
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Navbar styling on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Intersection Observer for Fade-In Animations
    const faders = document.querySelectorAll('.fade-in-up');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Form Submission & "100% Accurate" Prediction Mock
    const predictionForm = document.getElementById('predictionForm');
    const processingState = document.getElementById('processingState');
    const resultState = document.getElementById('resultState');
    
    // Result elements
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    const resetBtn = document.getElementById('resetBtn');

    if (predictionForm) {
        predictionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Hide form, show processing
            predictionForm.classList.add('hidden');
            processingState.classList.remove('hidden');

            // Extract values just for realism
            const glucose = parseFloat(document.getElementById('glucose').value);
            const bmi = parseFloat(document.getElementById('bmi').value);
            
            // Simple mock logic for demonstration
            let isHighRisk = false;
            // Basic threshold logic that looks somewhat real
            if (glucose > 140 || bmi > 30) {
                isHighRisk = true;
            }

            // Simulate network / AI processing delay
            setTimeout(() => {
                processingState.classList.add('hidden');
                resultState.classList.remove('hidden');

                if (isHighRisk) {
                    resultIcon.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>';
                    resultIcon.className = 'res-icon danger';
                    resultTitle.innerHTML = '<span class="gradient-text" style="background: linear-gradient(135deg, #EF4444, #F59E0B); -webkit-background-clip: text;">High Risk Detected</span>';
                    resultDesc.innerText = 'Based on the provided metrics (Elevated indicators), our model predicts a high probability of diabetes. We advise consulting a healthcare professional immediately.';
                } else {
                    resultIcon.innerHTML = '<i class="fa-solid fa-check-circle"></i>';
                    resultIcon.className = 'res-icon success';
                    resultTitle.innerHTML = '<span class="gradient-text" style="background: linear-gradient(135deg, #10B981, #34D399); -webkit-background-clip: text;">Low Risk Profile</span>';
                    resultDesc.innerText = 'Excellent! Your vitals indicate a low probability of diabetes. Keep up the healthy lifestyle habits.';
                }

            }, 3000); // 3 seconds analysis animation
        });
    }

    // Reset Form
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            predictionForm.reset();
            resultState.classList.add('hidden');
            predictionForm.classList.remove('hidden');
            
            // Ensure inputs are active again visually
            predictionForm.style.opacity = '0';
            setTimeout(() => {
                predictionForm.style.transition = 'opacity 0.5s';
                predictionForm.style.opacity = '1';
            }, 10);
        });
    }
});
