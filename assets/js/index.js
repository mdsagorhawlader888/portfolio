gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);

let scroll;
const select = (e) => document.querySelector(e);
const selectAll = (e) => document.querySelectorAll(e);

initPageTransitions();

/* -------------------------------------------
   First Load Preloader (Home)
------------------------------------------- */
function initLoaderHome() {
    const tl = gsap.timeline();

    tl.set(".loading-screen", { top: "0" });
    tl.set("main .once-in", { y: window.innerWidth > 540 ? "50vh" : "10vh" });
    tl.set(".loading-words", { opacity: 0, y: -50 });
    tl.set(".loading-words .active", { display: "none" });
    tl.set(".loading-words .home-active, .loading-words .home-active-last", {
        display: "flex",
        opacity: 0
    });
    tl.set(".loading-words .home-active-first", { opacity: 1 });
    tl.set(".loading-screen .rounded-div-wrap.bottom", {
        height: window.innerWidth > 540 ? "10vh" : "5vh"
    });
    tl.set("html", { cursor: "wait" });
    tl.call(() => { if (scroll) scroll.stop(); });

    tl.to(".loading-words", {
        duration: 0.8,
        opacity: 1,
        y: -50,
        ease: "power4.out",
        delay: 0.35
    });

    tl.to(".loading-words .home-active", {
        duration: 0.01,
        opacity: 1,
        stagger: 0.15,
        ease: "none",
        onStart: function () {
            gsap.to(".loading-words .home-active", {
                duration: 0.01,
                opacity: 0,
                stagger: 0.15,
                ease: "none",
                delay: 0.15
            });
        }
    }, "=-0.4");

    tl.to(".loading-words .home-active-last", {
        duration: 0.01,
        opacity: 1,
        delay: 0.15
    });

    tl.to(".loading-screen", {
        duration: 0.8,
        top: "-100%",
        ease: "power4.inOut",
        delay: 0.2
    });

    tl.to(".loading-screen .rounded-div-wrap.bottom", {
        duration: 1,
        height: "0vh",
        ease: "power4.inOut"
    }, "=-0.8");

    tl.to(".loading-words", {
        duration: 0.3,
        opacity: 0,
        ease: "none"
    }, "=-0.8");

    tl.set(".loading-screen", { top: "calc(-100%)" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });

    tl.to("main .once-in", {
        duration: 1.5,
        y: "0vh",
        stagger: 0.07,
        ease: "expo.out",
        clearProps: true
    }, "=-0.8");

    tl.set("html", { cursor: "auto" }, "=-1.2");
    tl.call(() => { if (scroll) scroll.start(); });
}

/* -------------------------------------------
   First Load Preloader (Subpages)
------------------------------------------- */
function initLoader() {
    const tl = gsap.timeline();

    tl.set(".loading-screen", { top: "0" });
    tl.set("main .once-in", { y: window.innerWidth > 540 ? "50vh" : "10vh" });
    tl.set(".loading-words", { opacity: 1, y: -50 });
    tl.set(".loading-screen .rounded-div-wrap.bottom", {
        height: window.innerWidth > 540 ? "10vh" : "5vh"
    });
    tl.set("html", { cursor: "wait" });

    tl.to(".loading-screen", {
        duration: 0.8,
        top: "-100%",
        ease: "power4.inOut",
        delay: 0.45
    });

    tl.to(".loading-screen .rounded-div-wrap.bottom", {
        duration: 1,
        height: "0vh",
        ease: "power4.inOut"
    }, "=-0.8");

    tl.to(".loading-words", {
        duration: 0.3,
        opacity: 0,
        ease: "none"
    }, "=-0.8");

    tl.set(".loading-screen", { top: "calc(-100%)" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });

    tl.to("main .once-in", {
        duration: 1,
        y: "0vh",
        stagger: 0.05,
        ease: "expo.out",
        clearProps: "true"
    }, "=-0.8");

    tl.set("html", { cursor: "auto" }, "=-0.8");
}

/* -------------------------------------------
   Exact Dennis-Style Page Transition In & Out
------------------------------------------- */
function pageTransitionIn() {
    const tl = gsap.timeline();

    tl.call(() => { if (scroll) scroll.stop(); });
    tl.set(".loading-screen", { top: "100%" });
    tl.set(".loading-words", { opacity: 0, y: 0 });
    tl.set("html", { cursor: "wait" });
    tl.set(".loading-screen .rounded-div-wrap.bottom", {
        height: window.innerWidth > 540 ? "10vh" : "5vh"
    });

    tl.to(".loading-screen", {
        duration: 0.5,
        top: "0%",
        ease: "power4.in"
    });

    tl.to(".loading-screen .rounded-div-wrap.top", {
        duration: 0.4,
        height: "10vh",
        ease: "power4.in"
    }, "=-0.5");

    tl.to(".loading-words", {
        duration: 0.8,
        opacity: 1,
        y: -50,
        ease: "power4.out",
        delay: 0.05
    });

    tl.set(".loading-screen .rounded-div-wrap.top", { height: "0vh" });

    tl.to(".loading-screen", {
        duration: 0.8,
        top: "-100%",
        ease: "power3.inOut"
    }, "=-0.2");

    tl.to(".loading-words", {
        duration: 0.6,
        opacity: 0,
        ease: "none"
    }, "=-0.8");

    tl.to(".loading-screen .rounded-div-wrap.bottom", {
        duration: 0.85,
        height: "0",
        ease: "power3.inOut"
    }, "=-0.6");

    tl.set("html", { cursor: "auto" }, "=-0.6");
    tl.set(".loading-screen .rounded-div-wrap.bottom", {
        height: window.innerWidth > 540 ? "10vh" : "5vh"
    });
    tl.set(".loading-screen", { top: "100%" });
    tl.set(".loading-words", { opacity: 0 });
}

function pageTransitionOut() {
    const tl = gsap.timeline();

    tl.set("main .once-in", {
        y: window.innerWidth > 540 ? "50vh" : "20vh"
    });

    tl.call(() => { if (scroll) scroll.start(); });

    tl.to("main .once-in", {
        duration: 1,
        y: "0vh",
        stagger: 0.05,
        ease: "expo.out",
        delay: 0.8,
        clearProps: "true",
        onComplete: () => {
            if (scroll) scroll.update();
            ScrollTrigger.refresh();
        }
    });
}

function initNextWord(data) {
    const parser = new DOMParser();
    const dom = parser.parseFromString(data.next.html, "text/html");
    const nextWords = dom.querySelector(".loading-words");
    if (nextWords && select(".loading-words")) {
        select(".loading-words").innerHTML = nextWords.innerHTML;
    }
}

function delay(ms = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/* -------------------------------------------
   Barba.js Page Transitions
------------------------------------------- */
function initPageTransitions() {
    if (typeof barba === "undefined") {
        initSmoothScroll(document);
        initScript();
        if (select('[data-barba-namespace="home"]')) {
            initLoaderHome();
        } else {
            initLoader();
        }
        return;
    }

    barba.hooks.before(() => {
        select("html").classList.add("is-transitioning");
    });

    barba.hooks.after(() => {
        select("html").classList.remove("is-transitioning");
        if (scroll) scroll.update();
    });

    barba.hooks.afterEnter(() => {
        window.scrollTo(0, 0);
        if (scroll) scroll.scrollTo(0, { duration: 0, disableLerp: true });
    });

    barba.hooks.leave(() => {
        $(".btn-hamburger").removeClass("active");
        $("body").removeClass("nav-active");
        $(".mouse-pos-list-image, .mouse-pos-list-btn").removeClass("active");
    });

    barba.init({
        sync: true,
        debug: false,
        timeout: 7000,
        transitions: [
            {
                name: "default",
                once(data) {
                    initSmoothScroll(data.next.container);
                    initScript();
                    initLoader();
                },
                async leave(data) {
                    pageTransitionIn();
                    await delay(495);
                    data.current.container.remove();
                },
                async beforeEnter(data) {
                    ScrollTrigger.getAll().forEach((t) => t.kill());
                    if (scroll) scroll.destroy();
                    initSmoothScroll(data.next.container);
                    initScript();
                },
                async enter(data) {
                    initNextWord(data);
                    pageTransitionOut();
                }
            },
            {
                name: "to-home",
                to: { namespace: ["home"] },
                once(data) {
                    initSmoothScroll(data.next.container);
                    initScript();
                    initLoaderHome();
                }
            }
        ]
    });
}

function initSmoothScroll(container) {
    const scrollEl = container ? container.querySelector("[data-scroll-container]") : select("[data-scroll-container]");
    if (!scrollEl || typeof LocomotiveScroll === "undefined") return;

    scroll = new LocomotiveScroll({
        el: scrollEl,
        smooth: true,
        lerp: 0.1
    });

    window.onresize = () => scroll.update();
    scroll.on("scroll", () => ScrollTrigger.update());

    ScrollTrigger.scrollerProxy(scrollEl, {
        scrollTop(value) {
            return arguments.length ? scroll.scrollTo(value, { duration: 0, disableLerp: true }) : scroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: scrollEl.style.transform ? "transform" : "fixed"
    });

    ScrollTrigger.defaults({
        scroller: scrollEl
    });

    const scrollbars = selectAll(".c-scrollbar");
    if (scrollbars.length > 1) {
        scrollbars[0].remove();
    }

    ScrollTrigger.addEventListener("refresh", () => scroll.update());
    ScrollTrigger.refresh();
}

/* -------------------------------------------
   Initialize All Interactive Modules
------------------------------------------- */
function initScript() {
    document.body.classList.remove("is-loading");
    initActiveNavState();
    initHamburgerNav();
    initMagneticButtons();
    initStickyCursorWithDelay();
    initScrolltriggerNav();
    initScrollLetters();
    initTricksWords();
    initScrolltriggerAnimations();
    initWorkFilter();
    initWorkViewToggle();
    initProjectPage();
    initContactForm();
    initTimeZone();
}

function initHamburgerNav() {
    $(".btn-hamburger").off("click").on("click", function () {
        $(this).toggleClass("active");
        $("body").toggleClass("nav-active");
    });

    $(".fixed-nav-back, .fixed-nav a").off("click").on("click", function () {
        $(".btn-hamburger").removeClass("active");
        $("body").removeClass("nav-active");
    });
}

/* -------------------------------------------
   Magnetic Buttons
------------------------------------------- */
function initMagneticButtons() {
    const magnets = document.querySelectorAll(".magnetic");

    if (window.innerWidth > 540) {
        magnets.forEach((magnet) => {
            magnet.addEventListener("mousemove", (event) => {
                const bounding = magnet.getBoundingClientRect();
                const strength = parseFloat(magnet.getAttribute("data-strength")) || 25;
                const strengthText = parseFloat(magnet.getAttribute("data-strength-text")) || 12;

                gsap.to(magnet, {
                    duration: 1.5,
                    x: ((event.clientX - bounding.left) / magnet.offsetWidth - 0.5) * strength,
                    y: ((event.clientY - bounding.top) / magnet.offsetHeight - 0.5) * strength,
                    rotate: "0.001deg",
                    ease: "power4.out"
                });

                const textEl = magnet.querySelector(".btn-text");
                if (textEl) {
                    gsap.to(textEl, {
                        duration: 1.5,
                        x: ((event.clientX - bounding.left) / magnet.offsetWidth - 0.5) * strengthText,
                        y: ((event.clientY - bounding.top) / magnet.offsetHeight - 0.5) * strengthText,
                        rotate: "0.001deg",
                        ease: "power4.out"
                    });
                }
            });

            magnet.addEventListener("mouseleave", () => {
                gsap.to(magnet, { duration: 1.5, x: 0, y: 0, ease: "elastic.out(1, 0.3)" });
                const textEl = magnet.querySelector(".btn-text");
                if (textEl) {
                    gsap.to(textEl, { duration: 1.5, x: 0, y: 0, ease: "elastic.out(1, 0.3)" });
                }
            });
        });
    }

    $(".btn-click.magnetic").off("mouseenter mouseleave").on("mouseenter", function () {
        const fill = $(this).find(".btn-fill");
        if (fill.length) {
            gsap.fromTo(fill, { y: "105%" }, { duration: 0.6, y: "0%", ease: "power2.inOut" });
        }
        const changeText = $(this).find(".btn-text-inner.change");
        if (changeText.length) {
            gsap.to(changeText, { duration: 0.3, color: "#FFFFFF", ease: "power3.in" });
        }
    }).on("mouseleave", function () {
        const fill = $(this).find(".btn-fill");
        if (fill.length) {
            gsap.to(fill, { duration: 0.6, y: "-105%", ease: "power2.inOut" });
        }
        const changeText = $(this).find(".btn-text-inner.change");
        if (changeText.length) {
            gsap.to(changeText, { duration: 0.3, color: "#1C1D20", ease: "power3.out", delay: 0.25 });
        }
    });
}

/* -------------------------------------------
   Sticky Delayed Floating Project Preview
------------------------------------------- */
function initStickyCursorWithDelay() {
    const cursorImage = document.querySelector(".mouse-pos-list-image");
    const cursorBtn = document.querySelector(".mouse-pos-list-btn");
    const floatWrap = document.querySelector(".float-image-wrap");
    const workItems = document.querySelectorAll(".work-item, .work-list-row");

    if (!cursorImage || !cursorBtn || !workItems.length) return;

    let posXImage = 0, posYImage = 0, posXBtn = 0, posYBtn = 0, mouseX = 0, mouseY = 0;

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    gsap.ticker.add(() => {
        posXImage += (mouseX - posXImage) / 12;
        posYImage += (mouseY - posYImage) / 12;
        posXBtn += (mouseX - posXBtn) / 7;
        posYBtn += (mouseY - posYBtn) / 7;
        gsap.set(cursorImage, { left: posXImage, top: posYImage });
        gsap.set(cursorBtn, { left: posXBtn, top: posYBtn });
    });

    workItems.forEach((item, index) => {
        const imgIndex = item.hasAttribute("data-index") ? parseInt(item.getAttribute("data-index"), 10) : index;
        item.addEventListener("mouseenter", () => {
            cursorImage.classList.add("active");
            cursorBtn.classList.add("active");
            if (floatWrap) {
                floatWrap.style.transform = `translateY(-${imgIndex * 22}em)`;
            }
        });
        item.addEventListener("mouseleave", () => {
            cursorImage.classList.remove("active");
            cursorBtn.classList.remove("active");
        });
    });
}

function initActiveNavState() {
    const container = document.querySelector("[data-barba-namespace]");
    if (!container) return;
    let ns = container.getAttribute("data-barba-namespace");
    if (ns === "project") ns = "work";
    document.querySelectorAll(".fixed-nav .nav-links li").forEach((li) => {
        li.classList.toggle("active", li.getAttribute("data-nav") === ns);
    });
}

/* -------------------------------------------
   Navbar Scrolled State (Floating Hamburger)
------------------------------------------- */
function initScrolltriggerNav() {
    document.body.classList.remove("scrolled");

    if (scroll) {
        scroll.on("scroll", (args) => {
            document.body.classList.toggle("scrolled", args.scroll.y > 120);
        });
    } else {
        window.addEventListener("scroll", () => {
            document.body.classList.toggle("scrolled", window.scrollY > 120);
        }, { passive: true });
    }
}

/* -------------------------------------------
   Bidirectional Infinite Marquee
------------------------------------------- */
function initScrollLetters() {
    const target = document.querySelector(".big-name .name-wrap");
    if (!target) return;

    let direction = 1;
    const roll1 = roll(".big-name .name-wrap", { duration: 18 });

    ScrollTrigger.create({
        trigger: select("[data-scroll-container]") || document.body,
        onUpdate(self) {
            if (self.direction !== direction) {
                direction *= -1;
                gsap.to(roll1, { timeScale: direction, overwrite: true });
            }
        }
    });

    function roll(targets, vars) {
        vars = vars || {};
        vars.ease = vars.ease || "none";
        const tl = gsap.timeline({
            repeat: -1,
            onReverseComplete() {
                this.totalTime(this.rawTime() + this.duration() * 10);
            }
        });
        const elements = gsap.utils.toArray(targets);
        const clones = elements.map((el) => {
            const clone = el.cloneNode(true);
            el.parentNode.appendChild(clone);
            return clone;
        });
        const positionClones = () => {
            elements.forEach((el, i) => {
                gsap.set(clones[i], {
                    position: "absolute",
                    top: el.offsetTop,
                    left: el.offsetLeft + el.offsetWidth
                });
            });
        };
        positionClones();
        elements.forEach((el, i) => {
            tl.to([el, clones[i]], { xPercent: -100, ...vars }, 0);
        });
        window.addEventListener("resize", () => {
            const t = tl.totalTime();
            tl.totalTime(0);
            positionClones();
            tl.totalTime(t);
        });
        return tl;
    }
}

/* -------------------------------------------
   Word-Split Reveal (TricksWords)
------------------------------------------- */
function initTricksWords() {
    const spanWords = document.getElementsByClassName("span-lines");
    for (let i = 0; i < spanWords.length; i++) {
        const wrap = spanWords.item(i);
        if (wrap.dataset.splitDone) continue;
        wrap.innerHTML = wrap.innerHTML.replace(
            /(^|<\/?[^>]+>|\s+)([^\s<]+)/g,
            '$1<span class="span-line"><span class="span-line-inner">$2</span></span>'
        );
        wrap.dataset.splitDone = "true";
    }
}

function initScrolltriggerAnimations() {
    if (document.querySelector(".span-lines.animate")) {
        $(".span-lines.animate").each(function () {
            const triggerElement = $(this);
            const targetElement = triggerElement.find(".span-line-inner");
            gsap.from(targetElement, {
                scrollTrigger: {
                    trigger: triggerElement,
                    start: "top 88%"
                },
                y: "100%",
                stagger: 0.015,
                ease: "power3.out",
                duration: 0.9
            });
        });
    }

    if (document.querySelector(".fade-in.animate")) {
        $(".fade-in.animate").each(function () {
            const el = $(this);
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 92%"
                },
                y: "2em",
                opacity: 0,
                ease: "expo.out",
                duration: 1.4
            });
        });
    }

    ScrollTrigger.matchMedia({
        "(min-width: 721px)": function () {
            if (document.querySelector(".footer-wrap") && document.querySelector(".footer-rounded-div .rounded-div-wrap")) {
                $(".footer-wrap").each(function () {
                    const triggerEl = $(this);
                    const targetEl = $(".footer-rounded-div .rounded-div-wrap");
                    const arrowEl = $("footer .footer-arrow");
                    const tl = gsap.timeline({
                        scrollTrigger: {
                            trigger: triggerEl,
                            start: "0% 100%",
                            end: "100% 100%",
                            scrub: 0
                        }
                    });
                    tl.to(targetEl, { height: 0, ease: "none" }, 0);
                    if (arrowEl.length) {
                        tl.from(arrowEl, { rotate: 15, ease: "none" }, 0);
                    }
                });
            }
        }
    });
}

/* -------------------------------------------
   Work Page Filter & View Switcher
------------------------------------------- */
function initWorkFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll("[data-category]");
    const listView = document.querySelector(".work-list-view");
    const gridView = document.querySelector(".work-tiles-grid");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.classList.contains("active")) return;
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const filter = btn.getAttribute("data-filter");

            if (listView) listView.classList.add("is-fading");
            if (gridView) gridView.classList.add("is-fading");
            if (scroll) {
                scroll.stop();
                scroll.scrollTo("top", { offset: 0, duration: 700, disableLerp: true });
            }

            setTimeout(() => {
                items.forEach((item) => {
                    const cat = item.getAttribute("data-category");
                    item.style.display = (filter === "all" || cat === filter) ? "" : "none";
                });
                if (listView) listView.classList.remove("is-fading");
                if (gridView) gridView.classList.remove("is-fading");
                if (scroll) {
                    scroll.update();
                    scroll.start();
                }
                ScrollTrigger.refresh();
            }, 300);
        });
    });
}

function initWorkViewToggle() {
    const viewButtons = document.querySelectorAll(".toggle-view-btn");
    const listView = document.querySelector(".work-list-view");
    const gridView = document.querySelector(".work-tiles-grid");
    if (!viewButtons.length || !listView || !gridView) return;

    viewButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.classList.contains("active")) return;
            viewButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const mode = btn.getAttribute("data-view");

            listView.classList.add("is-fading");
            gridView.classList.add("is-fading");
            if (scroll) {
                scroll.stop();
                scroll.scrollTo("top", { offset: 0, duration: 700, disableLerp: true });
            }

            setTimeout(() => {
                if (mode === "list") {
                    listView.classList.add("view-active");
                    gridView.classList.remove("view-active");
                } else {
                    gridView.classList.add("view-active");
                    listView.classList.remove("view-active");
                }
                listView.classList.remove("is-fading");
                gridView.classList.remove("is-fading");
                if (scroll) {
                    scroll.update();
                    scroll.start();
                }
                ScrollTrigger.refresh();
            }, 300);
        });
    });
}

/* -------------------------------------------
   Contact Form
------------------------------------------- */
function initContactForm() {
    $(".field").off("input focusout").on("input focusout", function () {
        $(this).closest(".form-col").toggleClass("not-empty", this.value.trim().length > 0);
    });

    const form = document.querySelector("#contactForm");
    if (form && !form.dataset.bound) {
        form.dataset.bound = "true";
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = form.querySelector("[name='name']").value.trim();
            const email = form.querySelector("[name='email']").value.trim();
            const service = form.querySelector("[name='service']").value.trim();
            const message = form.querySelector("[name='message']").value.trim();
            const statusEl = document.querySelector("#formStatus");
            const btnText = form.querySelector("button[type='submit'] .btn-text-inner");

            if (btnText) btnText.textContent = "Sending...";
            if (statusEl) {
                statusEl.className = "form-status";
                statusEl.textContent = "";
            }

            try {
                const res = await fetch("https://formsubmit.co/ajax/mdsagorhawlader888@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        service: service || "General Inquiry",
                        message,
                        _subject: `Portfolio Inquiry from ${name || "Visitor"}`
                    })
                });
                if (!res.ok) throw new Error("Form endpoint error");
                form.reset();
                $(".form-col").removeClass("not-empty");
                if (statusEl) {
                    statusEl.className = "form-status success";
                    statusEl.textContent = "Message sent! I will get back to you shortly.";
                }
            } catch (_) {
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
                if (statusEl) {
                    statusEl.className = "form-status error";
                    statusEl.textContent = "Direct send unavailable right now — opening your email app instead.";
                }
                window.location.href = `mailto:mdsagorhawlader888@gmail.com?subject=${subject}&body=${body}`;
            } finally {
                if (btnText) btnText.textContent = "Send it!";
            }
        });
    }
}

/* -------------------------------------------
   Live Dhaka, Bangladesh Timezone Clock
------------------------------------------- */
function initTimeZone() {
    const timeSpan = document.querySelector("#timeSpan");
    if (!timeSpan) return;

    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZoneName: "short"
    });

    const updateTime = () => {
        timeSpan.textContent = formatter.format(new Date());
    };
    updateTime();
    if (window._clockInterval) clearInterval(window._clockInterval);
    window._clockInterval = setInterval(updateTime, 1000);
}

/* -------------------------------------------
   Dynamic Project Case Study Hydration
------------------------------------------- */
const PROJECTS = [
    {
        slug: "aks-automation",
        title: "AKS Automation",
        role: "AI Automation & Architecture",
        stack: "Python, Agentic AI, Workflow Engine",
        year: "2026",
        subtitle: "AI-Powered Workflow Automation & Architecture Platform",
        description: "Designed and engineered an intelligent workflow automation system connecting LLM agent routers, webhook triggers, conditional logic, and database pipelines to eliminate manual operational bottlenecks.",
        image: "assets/img/project-automation.jpg",
        link: "https://github.com/mdsagorhawlader888"
    },
    {
        slug: "bean-and-brew",
        title: "Bean & Brew",
        role: "Specialty Coffee & E-Commerce",
        stack: "Full Stack Web, Database, Responsive UI",
        year: "2026",
        subtitle: "Specialty Coffee Platform & Online Ordering Experience",
        description: "Crafted a warm, editorial specialty coffee storefront featuring an interactive menu, cart management, and end-to-end online ordering across desktop and mobile.",
        image: "assets/img/project-coffee.jpg",
        link: "https://github.com/mdsagorhawlader888/Coffee-Shop"
    },
    {
        slug: "gift-com",
        title: "GIFT.COM",
        role: "Enterprise E-Commerce Platform",
        stack: "TypeScript, Secure API, Full Stack",
        year: "2026",
        subtitle: "Curated Gifting Marketplace & E-Commerce Architecture",
        description: "Built a full-stack e-commerce platform with curated product filtering, shopping cart state, secure backend APIs, and input validation designed for high-conversion online retail.",
        image: "assets/img/project-ecommerce.jpg",
        link: "https://github.com/mdsagorhawlader888"
    },
    {
        slug: "skylink-pc-controller",
        title: "SkyLink PC Controller",
        role: "Remote Control & Automation",
        stack: "Node.js, WebSockets, Windows Bridge",
        year: "2026",
        subtitle: "Low-Latency Remote PC Management & Control System",
        description: "Developed a real-time remote desktop streaming, hardware telemetry, process management, and mobile touch control system for managing Windows workstations remotely.",
        image: "assets/img/project-pccontroller.jpg",
        link: "https://github.com/mdsagorhawlader888"
    },
    {
        slug: "roktodip",
        title: "Roktodip (রক্তদ্বীপ)",
        role: "Full Stack Web App",
        stack: "React, Node.js, Geo-Search",
        year: "2026",
        subtitle: "Bhola District Blood Donation & Emergency Network",
        description: "A community health platform connecting blood donors and emergency patients across Bhola District with blood-group filtering, upazila-level search, and hospital hotlines.",
        image: "assets/img/project-roktodip.jpg",
        link: "https://github.com/mdsagorhawlader888"
    },
    {
        slug: "ai-video-studio",
        title: "AI Video Studio",
        role: "AI Video Creation & Direction",
        stack: "Generative Video, Motion Design, AI Pipelines",
        year: "2026",
        subtitle: "Generative Video Production & AI Editorial Platform",
        description: "End-to-end AI-powered video creation combining prompt engineering, camera-motion direction, multi-track timeline editing, and automated rendering.",
        image: "assets/img/project-aivideo.jpg",
        link: "contact.html"
    }
];

function initProjectPage() {
    const titleEl = document.querySelector("#projectTitle");
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const hashSlug = window.location.hash ? window.location.hash.replace(/^#/, "") : "";
    const slug = hashSlug || params.get("slug") || "aks-automation";
    const idx = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
    const project = PROJECTS[idx];
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

    document.title = `${project.title} • Mohammad Sagor Hawlader`;
    titleEl.textContent = project.title;
    select("#projectRole").textContent = project.role;
    select("#projectStack").textContent = project.stack;
    select("#projectYear").textContent = project.year;
    select("#projectSubtitle").textContent = project.subtitle;
    select("#projectDescription").textContent = project.description;

    const imgEl = select("#projectImage");
    imgEl.src = project.image;
    imgEl.alt = project.title;

    const linkEl = select("#projectLink");
    linkEl.href = project.link;
    if (project.link.startsWith("http")) {
        linkEl.target = "_blank";
        linkEl.rel = "noopener";
    } else {
        linkEl.removeAttribute("target");
        linkEl.removeAttribute("rel");
    }

    select("#nextProjectLink").href = `project.html#${nextProject.slug}`;
    select("#nextProjectTitle").textContent = nextProject.title;
    const nextImgEl = select("#nextProjectImage");
    nextImgEl.src = nextProject.image;
    nextImgEl.alt = nextProject.title;
}

