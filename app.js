// DOM Elements
const loader = document.getElementById("loader");
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const navbar = document.getElementById("navbar");
const dateEl = document.querySelector(".datenew");

// Loader
window.addEventListener("load", () => {
    loader.style.opacity = "0";
    setTimeout(() => {
        loader.style.display = "none";
    }, 500);
});

// Mobile Menu Toggle
mobileBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("flex");
});

// Close mobile menu when clicking a link
document.querySelectorAll("#mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
    });
});

// Update Year
dateEl.innerText = new Date().getFullYear();

// Scroll Effect for Navbar
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("shadow-lg");
        navbar.classList.replace("bg-black/80", "bg-black/95");
    } else {
        navbar.classList.remove("shadow-lg");
        navbar.classList.replace("bg-black/95", "bg-black/80");
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            
            // Trigger skill bars if inside this reveal
            const skillBars = entry.target.querySelectorAll(".skill-progress");
            skillBars.forEach(bar => {
                bar.style.width = bar.getAttribute("data-width");
            });

            // Trigger counters if inside this reveal
            const counters = entry.target.querySelectorAll(".counter");
            counters.forEach(counter => startCounter(counter));

            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));


// Counter Animation Logic
function startCounter(counter) {
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const increment = target / 50; // controls speed

    const updateCount = () => {
        if (count < target) {
            count += increment;
            counter.innerText = Math.ceil(count);
            setTimeout(updateCount, 40);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
}

// Water Ripple Effect
(function() {
    const canvas = document.createElement("canvas");
    canvas.id = "water-ripple-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let ripples = [];
    let lastMouseX = 0;
    let lastMouseY = 0;
    const spawnDistance = 12; // Min distance (pixels) between mousemoves to spawn ripples

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Ripple {
        constructor(x, y, isClick = false) {
            this.x = x;
            this.y = y;
            this.radius = 0;
            this.maxRadius = isClick ? 200 : 70 + Math.random() * 40;
            this.opacity = isClick ? 0.8 : 0.45;
            this.speed = isClick ? 3.5 : 1.8 + Math.random() * 0.8;
            this.color = "17, 192, 70"; // theme primary color rgb(17,192,70)
        }

        update() {
            this.radius += this.speed;
            this.opacity = Math.max(0, this.opacity - (this.speed / this.maxRadius));
        }

        draw() {
            if (this.opacity <= 0) return;

            // Main ring
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${this.color}, ${this.opacity})`;
            ctx.lineWidth = 1.8 * this.opacity;
            ctx.stroke();

            // Inner ring 1
            if (this.radius > 12) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius - 12, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${this.color}, ${this.opacity * 0.45})`;
                ctx.lineWidth = 1.2 * this.opacity;
                ctx.stroke();
            }

            // Inner ring 2
            if (this.radius > 24) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius - 24, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${this.color}, ${this.opacity * 0.15})`;
                ctx.lineWidth = 0.8 * this.opacity;
                ctx.stroke();
            }
        }
    }

    window.addEventListener("mousemove", (e) => {
        const distance = Math.hypot(e.clientX - lastMouseX, e.clientY - lastMouseY);
        if (distance > spawnDistance) {
            ripples.push(new Ripple(e.clientX, e.clientY));
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
        }
    });

    window.addEventListener("mousedown", (e) => {
        ripples.push(new Ripple(e.clientX, e.clientY, true));
    });

    // Touch devices support
    window.addEventListener("touchmove", (e) => {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            const distance = Math.hypot(touch.clientX - lastMouseX, touch.clientY - lastMouseY);
            if (distance > spawnDistance) {
                ripples.push(new Ripple(touch.clientX, touch.clientY));
                lastMouseX = touch.clientX;
                lastMouseY = touch.clientY;
            }
        }
    }, { passive: true });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = ripples.length - 1; i >= 0; i--) {
            const r = ripples[i];
            r.update();
            r.draw();
            if (r.opacity <= 0) {
                ripples.splice(i, 1);
            }
        }
        
        requestAnimationFrame(animate);
    }
    animate();
})();
