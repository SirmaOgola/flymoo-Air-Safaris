document.addEventListener("DOMContentLoaded", () => {
    // Navbar scroll effect
    window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".navbar");
        if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
        document.querySelectorAll("#nav-links a").forEach(link => {
            link.addEventListener("click", () => navLinks.classList.remove("active"));
        });
    }

    // Contact form alert
    const form = document.querySelector(".contact-form");
    if (form) form.addEventListener("submit", () => alert("Request sent successfully! We'll be in touch within the hour."));

    // Scroll-reveal animations (replaces AOS)
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(el => observer.observe(el));
    } else {
        // Fallback: just show everything
        revealEls.forEach(el => el.classList.add("in-view"));
    }
});

// Loader fade-out
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => loader.classList.add("fade-out"), 600);
    }
});

// Booking Modal Logic
const modal = document.getElementById('booking-modal');
const modalClose = document.querySelector('.modal-close');
const aircraftSelect = document.getElementById('aircraft-select');
const bookingForm = document.getElementById('booking-form');

function openBookingModal(aircraftName) {
    if (aircraftSelect) {
        aircraftSelect.value = aircraftName;
    }
    if (modal) modal.classList.add('active');
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// Attach click listeners to all "Request Charter" buttons that aren't external links (WhatsApp links bypass modal)
const charterButtons = document.querySelectorAll('.btn:not([target="_blank"])');
charterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const aircraftCard = btn.closest('.aircraft-card');
        if (aircraftCard) {
            const aircraftName = aircraftCard.querySelector('h3').innerText;
            openBookingModal(aircraftName);
        } else {
            openBookingModal('');
        }
    });
});

// Open modal from custom trigger buttons
const modalTriggers = document.querySelectorAll('.modal-trigger');
modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        if (aircraftSelect) aircraftSelect.value = '';
        openBookingModal('');
    });
});

/* ── GALLERY LIGHTBOX ── */
(function () {
    const trackWrap = document.getElementById('gallery-track-wrap');
    const items = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || items.length === 0) return;

    const lbImg = document.getElementById('lightbox-img');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbClose = document.getElementById('lightbox-close');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');

    // Build a de-duplicated photo list (the track is doubled for seamless scroll)
    const totalUnique = items.length / 2;
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = ((index % totalUnique) + totalUnique) % totalUnique;
        updateLightbox();
        lightbox.classList.add('active');
        if (trackWrap) trackWrap.classList.add('paused');
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        const item = items[currentIndex];
        const img = item.querySelector('img');
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCounter.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(totalUnique).padStart(2, '0');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        if (trackWrap) trackWrap.classList.remove('paused');
        document.body.style.overflow = '';
    }

    function showNext() { currentIndex = (currentIndex + 1) % totalUnique; updateLightbox(); }
    function showPrev() { currentIndex = (currentIndex - 1 + totalUnique) % totalUnique; updateLightbox(); }

    items.forEach((item, i) => {
        item.addEventListener('click', () => openLightbox(i));
    });

    lbClose.addEventListener('click', closeLightbox);
    lbNext.addEventListener('click', showNext);
    lbPrev.addEventListener('click', showPrev);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    // Touch swipe support
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 50) { dx > 0 ? showPrev() : showNext(); }
    }, { passive: true });
})();
