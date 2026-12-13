document.addEventListener("DOMContentLoaded", () => {

    // PAGE LOADER
    const loader = document.getElementById("pageLoader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("loaded");
        }, 350);
    });

    // Fallback if page load event already happened
    if (document.readyState === "complete") {
        loader?.classList.add("loaded");
    }

    // STICKY HEADER EFFECT
    const header = document.getElementById("siteHeader");

    function updateHeader() {
        if (window.scrollY > 30) {
            header?.classList.add("scrolled");
        } else {
            header?.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    menuToggle?.addEventListener("click", () => {
        mainNav?.classList.toggle("open");
        menuToggle.classList.toggle("active");
        menuToggle.setAttribute(
            "aria-expanded",
            mainNav?.classList.contains("open") ? "true" : "false"
        );
    });

    mainNav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle?.classList.remove("active");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    // PORTFOLIO FILTERS
    /** @type {NodeListOf<HTMLButtonElement>} */
    const filterButtons = document.querySelectorAll(".filter-btn");

    const portfolioCards = document.querySelectorAll(".portfolio-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            portfolioCards.forEach(card => {
                const category = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                card.classList.toggle("hide", !shouldShow);
            });
        });
    });

    // VIDEO MODAL
    const videoModal = document.getElementById("videoModal");
    const videoFrame = document.getElementById("videoFrame");
    const modalClose = document.getElementById("modalClose");

    const videoCards = document.querySelectorAll(".video-project");

    /**
     * @param {string | undefined} videoId
     */
    function openVideo(videoId) {
        if (!videoId || !videoModal || !videoFrame) return;

        videoFrame.src =
            "https://www.youtube.com/embed/" +
            encodeURIComponent(videoId) +
            "?autoplay=1&rel=0";

        videoModal.classList.add("open");
        videoModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeVideo() {
        if (!videoModal || !videoFrame) return;

        videoModal.classList.remove("open");
        videoModal.setAttribute("aria-hidden", "true");

        // Stop video playback when modal closes
        videoFrame.src = "";

        document.body.classList.remove("modal-open");
    }

    videoCards.forEach(card => {
        card.addEventListener("click", () => {
            openVideo(card.dataset.video);
        });
    });

    modalClose?.addEventListener("click", closeVideo);

    videoModal?.addEventListener("click", event => {
        if (event.target === videoModal) {
            closeVideo();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeVideo();
        }
    });

    // FAQ ACCORDION
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        question?.addEventListener("click", () => {

            const wasOpen = item.classList.contains("open");

            // Close other questions
            faqItems.forEach(otherItem => {
                otherItem.classList.remove("open");

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                if (otherAnswer) {
                    otherAnswer.style.maxHeight = null;
                }

                otherItem.querySelector(".faq-question")
                    ?.setAttribute("aria-expanded", "false");
            });

            // Open selected question
            if (!wasOpen) {
                item.classList.add("open");

                if (answer) {
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }

                question.setAttribute("aria-expanded", "true");
            }
        });
    });

    // SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".section-heading, .service-card, .portfolio-card, .client-showcase, .process-step, .about-copy, .pricing-card, .faq-item, .live-copy"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // FOOTER YEAR
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // WHATSAPP BUTTON
    const whatsappButton = document.getElementById("whatsappButton");

    whatsappButton?.addEventListener("click", function (e) {
        e.preventDefault();

        const phoneNumber = "919984438518"; // Apna WhatsApp number
        const message = "Hello! I'm interested in purchasing your services. I'd like to know more about your services, pricing, and the process of getting started.";

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    });
});
