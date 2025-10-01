document.addEventListener('DOMContentLoaded', function() {
    // --- 1. Smooth Scrolling (Interaktivitas Menu) ---
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Lakukan scroll halus (smooth scroll)
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- 2. Scroll Reveal Animation (Fitur Canggih) ---
    const revealElements = document.querySelectorAll('.reveal');

    // Buat Intersection Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan class 'active' saat elemen masuk viewport (trigger animasi)
                entry.target.classList.add('active');
                // Hentikan pengamatan setelah animasi diaktifkan
                observer.unobserve(entry.target); 
            }
        });
    }, {
        // threshold: 0.1 berarti animasi dipicu saat 10% elemen sudah terlihat
        threshold: 0.1 
    });

    // Mulai mengamati semua elemen dengan class .reveal
    revealElements.forEach(element => {
        observer.observe(element);
    });
});
