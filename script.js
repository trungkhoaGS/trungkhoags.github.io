function createElementWithText(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
        el.className = className;
    }
    if (text !== undefined) {
        el.textContent = text;
    }
    return el;
}

function createLinkElement(className, href, text, openNewTab) {
    const link = document.createElement("a");
    link.className = className;
    link.href = href;
    link.textContent = text;
    if (openNewTab) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }
    return link;
}

function buildTechFragment(techArray) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < techArray.length; i++) {
        fragment.appendChild(createElementWithText("span", "tech-chip", techArray[i]));
    }
    return fragment;
}

function renderGreeting(greetingEl, greetingText) {
    const fullName = "Nguyễn Trần Trung Khoa";
    if (greetingText.includes(fullName)) {
        const parts = greetingText.split(fullName);
        const nameSpan = createElementWithText("span", "full-name", fullName);
        greetingEl.replaceChildren(
            document.createTextNode(parts[0]),
            nameSpan,
            document.createTextNode(parts.slice(1).join(fullName))
        );
    } else {
        greetingEl.textContent = greetingText;
    }
}

function renderHeroSection() {
    const cleanPhone = PROFILE_DATA.phone.replaceAll(" ", "");

    document.getElementById("nav-brand").textContent = PROFILE_DATA.brand;
    document.getElementById("hero-badge").textContent = PROFILE_DATA.badge;
    renderGreeting(document.getElementById("hero-greeting"), PROFILE_DATA.greeting);
    document.getElementById("hero-role").textContent = PROFILE_DATA.role;
    document.getElementById("hero-desc").textContent = PROFILE_DATA.description;
    document.getElementById("hero-avatar").src = PROFILE_DATA.avatar;
    document.getElementById("terminal-text").textContent = PROFILE_DATA.terminalLine;

    const socialContainer = document.getElementById("social-links");
    socialContainer.replaceChildren(
        createLinkElement("social-pill", PROFILE_DATA.github, "GitHub", true),
        createLinkElement("social-pill", "mailto:" + PROFILE_DATA.email, "Gmail", false),
        createLinkElement("social-pill", "tel:" + cleanPhone, "SĐT", false)
    );
}

function buildProjectCard(project, index) {
    const card = createElementWithText("article", "project-card reveal");
    card.style.setProperty("--reveal-delay", `${Math.min(index * 110, 440)}ms`);

    const contentWrap = document.createElement("div");
    const topRow = createElementWithText("div", "project-top");
    topRow.appendChild(createElementWithText("h3", "project-title", project.title));
    topRow.appendChild(createElementWithText("span", "project-tag", project.type));

    const desc = createElementWithText("p", "project-desc", project.description);
    const techWrap = createElementWithText("div", "tech-list");
    techWrap.appendChild(buildTechFragment(project.tech));

    contentWrap.appendChild(topRow);
    contentWrap.appendChild(desc);
    contentWrap.appendChild(techWrap);
    card.appendChild(contentWrap);

    const linksWrap = createElementWithText("div", "project-links");
    let linkCount = 0;

    if (project.demoUrl !== "") {
        linksWrap.appendChild(createLinkElement("project-link", project.demoUrl, "Mở liên kết →", true));
        linkCount++;
    }
    if (project.codeUrl !== "") {
        linksWrap.appendChild(createLinkElement("project-link", project.codeUrl, "Source Code", true));
        linkCount++;
    }
    if (linkCount > 0) {
        card.appendChild(linksWrap);
    }

    return card;
}

function renderProjectsSection() {
    const container = document.getElementById("projects-list");
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < PROJECTS_DATA.length; i++) {
        fragment.appendChild(buildProjectCard(PROJECTS_DATA[i], i));
    }

    container.replaceChildren(fragment);
}

function buildInfoCardContent(cardElement, heading, items) {
    const list = createElementWithText("ul", "info-list");

    for (let i = 0; i < items.length; i++) {
        const li = document.createElement("li");
        li.appendChild(createElementWithText("strong", "", items[i].title));
        li.appendChild(createElementWithText("span", "", items[i].detail));
        list.appendChild(li);
    }

    cardElement.replaceChildren(
        createElementWithText("h3", "", heading),
        list
    );
}

function renderSkillsAndEducation() {
    const coreTechContainer = document.getElementById("core-tech-list");
    coreTechContainer.replaceChildren(buildTechFragment(CORE_TECH_LIST));

    buildInfoCardContent(document.getElementById("edu-card"), "Học Vấn", EDUCATION_ITEMS);
    buildInfoCardContent(document.getElementById("extra-card"), "Kinh Nghiệm & Hoạt Động", EXTRA_ITEMS);
}

function createContactTile(label, value, href, openNewTab) {
    const tag = href ? "a" : "div";
    const tile = document.createElement(tag);
    tile.className = "contact-item-box";

    if (href) {
        tile.href = href;
        if (openNewTab) {
            tile.target = "_blank";
            tile.rel = "noopener noreferrer";
        }
    }

    tile.appendChild(createElementWithText("span", "contact-label", label));
    tile.appendChild(createElementWithText("span", "contact-value", value));
    return tile;
}

function renderContactSection() {
    const cleanPhone = PROFILE_DATA.phone.replaceAll(" ", "");
    const contactBox = document.getElementById("contact-box");

    const grid = createElementWithText("div", "contact-grid");
    grid.appendChild(createContactTile("EMAIL", PROFILE_DATA.email, "mailto:" + PROFILE_DATA.email, false));
    grid.appendChild(createContactTile("ĐIỆN THOẠI", PROFILE_DATA.phone, "tel:" + cleanPhone, false));
    grid.appendChild(createContactTile("GITHUB", PROFILE_DATA.githubLabel, PROFILE_DATA.github, true));
    grid.appendChild(createContactTile("ĐỊA CHỈ", PROFILE_DATA.location, "", false));

    contactBox.replaceChildren(
        createElementWithText("div", "contact-badge", "✉"),
        createElementWithText("h2", "", PROFILE_DATA.contactTitle),
        createElementWithText("p", "", PROFILE_DATA.contactDesc),
        grid,
        createLinkElement("btn btn-primary", "mailto:" + PROFILE_DATA.email, "Gửi Email Cho Tôi", false)
    );

    document.getElementById("footer-text").textContent = PROFILE_DATA.footerText;
}

function revealElement(el) {
    if (!el.classList.contains("is-visible")) {
        el.classList.add("is-visible");
    }
}

function checkVisibleOnScroll() {
    const targets = document.querySelectorAll(".reveal:not(.is-visible)");
    const triggerLine = window.innerHeight * 0.92;

    for (let i = 0; i < targets.length; i++) {
        const rect = targets[i].getBoundingClientRect();
        if (rect.top <= triggerLine) {
            revealElement(targets[i]);
        }
    }
}

function revealElementsInRange(startIndex) {
    const targets = document.querySelectorAll(".reveal");
    for (let i = 0; i <= startIndex && i < targets.length; i++) {
        revealElement(targets[i]);
    }
}

function setupScrollReveal() {
    checkVisibleOnScroll();

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                for (let i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        revealElement(entries[i].target);
                        observer.unobserve(entries[i].target);
                    }
                }
            },
            {
                threshold: 0.05,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        const targets = document.querySelectorAll(".reveal:not(.is-visible)");
        for (let i = 0; i < targets.length; i++) {
            observer.observe(targets[i]);
        }
    }

    window.addEventListener("scroll", checkVisibleOnScroll, { passive: true });
    window.addEventListener("resize", checkVisibleOnScroll, { passive: true });

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    for (let i = 0; i < anchorLinks.length; i++) {
        anchorLinks[i].addEventListener("click", function () {
            const targetId = this.getAttribute("href").slice(1);
            if (!targetId) {
                return;
            }
            const section = document.getElementById(targetId);
            if (!section) {
                return;
            }
            const allReveal = Array.from(document.querySelectorAll(".reveal"));
            const firstInside = section.querySelector(".reveal");
            if (firstInside) {
                const idx = allReveal.indexOf(firstInside);
                revealElementsInRange(idx);
            }
        });
    }
}

function initPortfolioPage() {
    renderHeroSection();
    renderProjectsSection();
    renderSkillsAndEducation();
    renderContactSection();
    setupScrollReveal();
}

initPortfolioPage();