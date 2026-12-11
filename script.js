// HERO SLIDESHOW
(() => {
    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".hero-dot")];
    const count = document.getElementById("heroCount");
    const hero = document.querySelector(".hero");
    let current = 0;
    let timer;

    function showSlide(index) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === current);
            dot.setAttribute("aria-pressed", String(i === current));
        });

        count.textContent = `0${current + 1} / 0${slides.length}`;
    }

    function startTimer() {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 4000);
    }

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            showSlide(Number(dot.dataset.slide));
            startTimer();
        });
    });

    hero.addEventListener("mouseenter", () => clearInterval(timer));
    hero.addEventListener("mouseleave", startTimer);
    hero.addEventListener("focusin", () => clearInterval(timer));
    hero.addEventListener("focusout", startTimer);

    showSlide(0);
    startTimer();
})();

// MOBILE NAVIGATION
(() => {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");

    toggle.addEventListener("click", () => {
        const isOpen = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.textContent = isOpen ? "CLOSE ✕" : "MENU ☰";
    });

    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            links.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            toggle.textContent = "MENU ☰";
        });
    });
})();

document.getElementById("year").textContent = new Date().getFullYear();


(() => {
    const preloader = document.getElementById("renniPreloader");
    const progressBar = document.getElementById("preloaderBar");
    const percentage = document.getElementById("preloaderPercent");

    if (!preloader || !progressBar || !percentage) return;

    let progress = 0;
    let finished = false;

    function updateProgress(value) {
        progress = Math.min(100, Math.max(progress, value));
        progressBar.style.width = progress + "%";
        percentage.textContent = String(Math.round(progress)).padStart(2, "0");
    }

    function hidePreloader() {
        if (finished) return;
        finished = true;

        updateProgress(100);

        window.setTimeout(() => {
            preloader.classList.add("is-hidden");
            document.body.classList.add("renni-loaded");
        }, 250);
    }

   
    const progressTimer = window.setInterval(() => {
        if (finished) {
            window.clearInterval(progressTimer);
            return;
        }

        if (progress < 85) {
            updateProgress(progress + Math.max(1, (85 - progress) * 0.12));
        }
    }, 100);

  
    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, { once: true });
    }

    window.setTimeout(hidePreloader, 10000);
})();
