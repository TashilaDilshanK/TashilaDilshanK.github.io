const roles = [
    "Full-Stack Software Engineer",
    "Web Developer",
    "UI/UX Designer",
    "Problem Solver",
    "Creative Thinker",
    "Mobile App Developer",
    "Game Developer",
    "AI Researcher",
    "Graphic Designer",
    "Video Editor",
    "Content Creator",
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const element = document.getElementById("typing-text");
    if (!element) return;

    const currentRole = roles[index];

    if (isDeleting) {
        // Deleting
        charIndex--;
        element.textContent = currentRole.substring(0, charIndex);
    } else {
        // Typing
        charIndex++;
        element.textContent = currentRole.substring(0, charIndex);
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Offcanvas Sidebar
const offcanvasMenu = document.getElementById("offcanvasMenu");

if (offcanvasMenu) {
    const offcanvasLinks = offcanvasMenu.querySelectorAll(".nav-link");

    offcanvasLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                const bsOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasMenu);

                offcanvasMenu.addEventListener("hidden.bs.offcanvas", () => {
                    if (targetSection) {
                        targetSection.scrollIntoView({ behavior: "smooth" });
                    }
                }, { once: true });

                bsOffcanvas.hide();
            }
        });
    });
}

// Learn More Modal
const learnMoreModal = document.getElementById("learnMoreModal");
const learnMoreBox = document.getElementById("learnMoreBox");

function openModal() {
    if (!learnMoreModal) return;
    learnMoreModal.classList.add("active");
    learnMoreModal.style.display = "flex";
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
        learnMoreModal.scrollTop = 0;
        if (learnMoreBox) {
            learnMoreBox.scrollTop = 0;
            learnMoreBox.focus({ preventScroll: true });
        }
    });
}

function closeModal() {
    if (!learnMoreModal) return;
    learnMoreModal.classList.remove("active");
    learnMoreModal.style.display = "none";
    document.body.style.overflow = "";
}

// Close when clicking outside the box
if (learnMoreModal) {
    learnMoreModal.addEventListener("click", (e) => {
        if (e.target === learnMoreModal) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && learnMoreModal && learnMoreModal.classList.contains("active")) {
        closeModal();
    }
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                formResult.className = "mt-3 text-center custom-alert-success";
                formResult.innerHTML = '<i class="fas fa-check-circle me-2"></i> Message sent successfully!';
                contactForm.reset();
            } else {
                formResult.className = "mt-3 text-center custom-alert-error";
                formResult.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i> Something went wrong. Please try again.';
            }
        } catch (error) {
            formResult.className = "mt-3 text-center custom-alert-error";
            formResult.innerHTML = '<i class="fas fa-exclamation-circle me-2"></i> Network error. Please try again later.';
        } finally {
            submitBtn.innerHTML = "Send Message";
            submitBtn.disabled = false;

            setTimeout(() => {
                formResult.classList.add("d-none");
            }, 5000);
        }
    });
}

// Scroll to Top Button & Progress Ring
const scrollTopBtn = document.getElementById("scrollTopBtn");
const progressCircle = document.getElementById("scrollProgressCircle");

if (scrollTopBtn && progressCircle) {
    const radius = progressCircle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressCircle.style.strokeDashoffset = circumference;

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        if (scrollTop > 200) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

        const scrollProgress = docHeight > 0 ? scrollTop / docHeight : 0;
        const offset = circumference - scrollProgress * circumference;
        progressCircle.style.strokeDashoffset = offset;
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Preloader
const devPreloader = document.getElementById("devPreloader");
const devTerminalBody = document.getElementById("devTerminalBody");
const devPercent = document.getElementById("devPercent");
const devSkipBtn = document.getElementById("devSkipBtn");

if (devPreloader && devTerminalBody && devPercent) {
    if (sessionStorage.getItem("portfolioBooted")) {
        devPreloader.style.display = "none";
    } else {
        document.body.style.overflow = "hidden";
        let isSkipped = false;

        const cipherChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+<>";
        const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        const updatePercent = (target) => {
            const val = Math.min(100, target);
            devPercent.textContent = val < 10 ? "0" + val : String(val);
        };

        const finishPreloader = () => {
            if (devPreloader.classList.contains("open")) return;
            isSkipped = true;
            sessionStorage.setItem("portfolioBooted", "true");
            updatePercent(100);
            devPreloader.classList.add("open");
            document.body.style.overflow = "";
            setTimeout(() => {
                devPreloader.style.display = "none";
            }, 850);
        };

        if (devSkipBtn) {
            devSkipBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                finishPreloader();
            });
        }

        devPreloader.addEventListener("click", finishPreloader);

        async function typeCommand(promptText, cmdText, targetPercent) {
            if (isSkipped) return;
            const line = document.createElement("div");
            line.className = "dev-line";

            const promptSpan = document.createElement("span");
            promptSpan.className = "prompt-user";
            promptSpan.textContent = promptText;

            const cmdSpan = document.createElement("span");
            line.appendChild(promptSpan);
            line.appendChild(cmdSpan);
            devTerminalBody.appendChild(line);

            for (let i = 0; i < cmdText.length; i++) {
                if (isSkipped) return;
                cmdSpan.textContent += cmdText.charAt(i);
                updatePercent(Math.floor(((i + 1) / cmdText.length) * targetPercent));
                await wait(10);
            }
        }

        async function streamLog(time, tag, message, okText, startP, endP) {
            if (isSkipped) return;
            const line = document.createElement("div");
            line.className = "dev-line";

            const timeSpan = document.createElement("span");
            timeSpan.className = "log-time";
            timeSpan.textContent = `[${time}]`;

            const tagSpan = document.createElement("span");
            tagSpan.className = "log-tag";
            tagSpan.textContent = `[${tag}]`;

            const msgSpan = document.createElement("span");
            line.appendChild(timeSpan);
            line.appendChild(tagSpan);
            line.appendChild(msgSpan);
            devTerminalBody.appendChild(line);

            for (let i = 0; i < message.length; i++) {
                if (isSkipped) return;
                msgSpan.textContent += message.charAt(i);
                const stepP = startP + Math.floor(((i + 1) / message.length) * (endP - startP));
                updatePercent(stepP);
                await wait(4);
            }

            if (isSkipped) return;
            await wait(35);
            const okSpan = document.createElement("span");
            okSpan.className = "log-ok";
            okSpan.textContent = `[${okText}]`;
            line.appendChild(okSpan);
        }

        async function decodeLine(finalText) {
            if (isSkipped) return;
            const line = document.createElement("div");
            line.className = "dev-line granted-line";
            devTerminalBody.appendChild(line);

            let iteration = 0;
            while (iteration <= finalText.length) {
                if (isSkipped) return;
                let output = "";
                for (let i = 0; i < finalText.length; i++) {
                    if (i < iteration || finalText[i] === " ") {
                        output += finalText[i];
                    } else {
                        output += cipherChars[Math.floor(Math.random() * cipherChars.length)];
                    }
                }
                line.textContent = output;
                iteration += 2.2;
                await wait(12);
            }
            line.textContent = finalText;
            updatePercent(100);
        }

        async function runBootSequence() {
            await wait(60);
            await typeCommand("guest@tashila.dev:~$", "ssh -i core.key init --mode=full", 22);
            await wait(60);

            await streamLog("0.14s", "NET", "TLS 1.3 encrypted tunnel established", "OK", 22, 42);
            await wait(40);

            await streamLog("0.48s", "SYS", "Mounting stack: Java, PHP, React, MySQL", "OK", 42, 65);
            await wait(40);

            await streamLog("0.82s", "AI", "Loading Python_AI & Smart Solutions core", "ACTIVE", 65, 84);
            await wait(40);

            await streamLog("1.16s", "DEV", "Verifying Full-Stack & Lecturer profile", "VERIFIED", 84, 96);
            await wait(60);

            await decodeLine(">> ACCESS GRANTED // WELCOME TO TASHILA.DEV");
            await wait(240);

            finishPreloader();
        }

        if (document.readyState === "complete") {
            runBootSequence();
        } else {
            window.addEventListener("load", runBootSequence);
        }
    }
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    // Mouse Spotlight
    const spotlight = document.getElementById("mouseSpotlight");
    if (spotlight) {
        window.addEventListener("mousemove", (e) => {
            spotlight.style.opacity = "1";
            spotlight.style.setProperty("--x", `${e.clientX}px`);
            spotlight.style.setProperty("--y", `${e.clientY}px`);
        });

        document.addEventListener("mouseleave", () => {
            spotlight.style.opacity = "0";
        });
    }

    // 3D Glass Card Tilt
    const tiltCards = document.querySelectorAll(".project-box, .skill-box");

    tiltCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
        });
    });
}