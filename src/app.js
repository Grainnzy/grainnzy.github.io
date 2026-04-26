import { audienceGroups, brand, experienceCards, menuItems, promises } from './content.js';

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const renderMenuCard = (item) => `
    <article class="menu-card reveal">
        <button
            class="menu-image-trigger"
            type="button"
            aria-label="View ${item.name} image in full size"
            data-image="${assetUrl(item.image)}"
            data-title="${item.name}"
        >
            <div class="menu-image ${item.variant}">
                <div class="menu-image-surface">
                    <img src="${assetUrl(item.image)}" alt="${item.name}" loading="lazy">
                </div>
                <span class="menu-image-hint">Tap to enlarge</span>
                <div class="fallback-copy">
                    <span>${item.fallback}</span>
                </div>
            </div>
        </button>
        <div class="menu-copy">
            <p class="menu-tag">${item.tag}</p>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
        </div>
    </article>
`;

const renderPromiseCard = (item) => `
    <article class="promise-card reveal">
        <span>${item.id}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    </article>
`;

const renderExperienceCard = (item) => `
    <article class="experience-card reveal">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
    </article>
`;

export const createAppMarkup = () => `
    <div class="site-shell">
        <header class="topbar">
            <a class="brand" href="#home" aria-label="${brand.name} home">
                <span class="brand-mark">Gz</span>
                <span class="brand-text">${brand.name}</span>
            </a>

            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav class="nav" id="site-nav">
                <a href="#menu">Menu</a>
                <a href="#about">About</a>
                <a href="#why-grainnzy">Why GrainnZy</a>
                <a href="#promise">Promise</a>
                <a href="#orders">Orders</a>
            </nav>
        </header>

        <main>
            <section class="hero reveal" id="home">
                <div class="hero-copy">
                    <p class="eyebrow">${brand.heroEyebrow}</p>
                    <h1>${brand.heroTitle}</h1>
                    <p class="hero-text">${brand.heroText}</p>

                    <div class="hero-pills" aria-label="Brand highlights">
                        ${brand.heroPills.map((pill) => `<span>${pill}</span>`).join('')}
                    </div>

                    <div class="hero-actions">
                        <a class="button button-primary" href="#menu">Explore the menu</a>
                        <a class="button button-secondary" href="#about">Read the mission</a>
                    </div>

                    <div class="hero-stats" aria-label="GrainnZy quick stats">
                        ${brand.heroStats
                            .map(
                                (stat) => `
                                    <div class="hero-stat">
                                        <strong>${stat.value}</strong>
                                        <span>${stat.label}</span>
                                    </div>
                                `
                            )
                            .join('')}
                    </div>
                </div>

                <div class="hero-panel reveal">
                    <div class="hero-card hero-card-main">
                        <p class="card-label">Signature mindset</p>
                        <h2>Taste first. Nutrition backed.</h2>
                        <p>
                            No extreme diets. No bland meals. Just food that supports your goals and still
                            feels worth ordering again.
                        </p>
                    </div>
                    <div class="hero-card hero-card-accent">
                        <p class="metric">${menuItems.length}</p>
                        <p class="metric-label">launch items made for everyday performance</p>
                    </div>
                </div>
            </section>

            <section class="experience-section reveal" id="why-grainnzy">
                <div class="section-heading section-heading-tight">
                    <p class="eyebrow">Why GrainnZy</p>
                    <h2>Designed to feel premium on every screen and simple to order from.</h2>
                </div>

                <div class="experience-grid">
                    ${experienceCards.map(renderExperienceCard).join('')}
                </div>
            </section>

            <section class="menu-section reveal" id="menu">
                <div class="section-heading">
                    <p class="eyebrow">Featured menu</p>
                    <h2>Protein-forward picks that still taste like a reward.</h2>
                </div>

                <div class="menu-grid">
                    ${menuItems.map(renderMenuCard).join('')}
                </div>
            </section>

            <section class="story-section reveal" id="about">
                <div class="story-card story-card-large">
                    <p class="eyebrow">Our mission</p>
                    <h2>${brand.missionTitle}</h2>
                    <p>${brand.missionText}</p>
                </div>

                <div class="story-card story-card-list">
                    <p class="eyebrow">What we stand for</p>
                    <ul>
                        ${brand.principles.map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </section>

            <section class="audience-section reveal">
                <div class="section-heading section-heading-tight">
                    <p class="eyebrow">Who it is for</p>
                    <h2>Clean eating that adapts to real routines.</h2>
                </div>

                <div class="audience-grid">
                    ${audienceGroups
                        .map(
                            (group) => `
                                <article class="audience-pill reveal">
                                    <p>${group}</p>
                                </article>
                            `
                        )
                        .join('')}
                </div>
            </section>

            <section class="promise-section reveal" id="promise">
                <div class="section-heading">
                    <p class="eyebrow">The GrainnZy promise</p>
                    <h2>Built for people who care about performance and flavor equally.</h2>
                </div>

                <div class="promise-grid">
                    ${promises.map(renderPromiseCard).join('')}
                </div>
            </section>

            <section class="launch-section reveal" id="orders">
                <div>
                    <p class="eyebrow">Now Taking Orders</p>
                    <h2>Order fresh, protein-rich meals directly from GrainnZy.</h2>
                    <p>
                        Orders are available on <strong>Zomato</strong> and <strong>Swiggy</strong>. For any queries, email us at <strong>${brand.contactEmail}</strong>.
                    </p>
                    <div class="launch-badges" aria-label="Launch highlights">
                        ${brand.launchHighlights.map((item) => `<span>${item}</span>`).join('')}
                    </div>
                </div>

                <div class="launch-actions">
                    <a class="button button-primary" href="mailto:${brand.contactEmail}">Email us for queries</a>
                    <a class="button button-secondary" href="#menu">See featured items</a>
                </div>
            </section>
        </main>

        <div class="mobile-cta">
            <a class="button button-primary" href="#menu">View menu</a>
            <a class="button button-secondary" href="mailto:${brand.contactEmail}">Contact</a>
        </div>

        <footer class="site-credit reveal" aria-label="Site credit">
            <p>
                Designed and developed by
                <a href="https://piyushbadule.github.io/" target="_blank" rel="noreferrer">Piyush Badule</a>
            </p>
        </footer>

        <div class="image-lightbox" aria-hidden="true">
            <button class="image-lightbox-backdrop" type="button" aria-label="Close full-size image"></button>
            <div class="image-lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="image-lightbox-title">
                <button class="image-lightbox-close" type="button" aria-label="Close image preview">Close</button>
                <img class="image-lightbox-image" src="" alt="">
                <p class="image-lightbox-title" id="image-lightbox-title"></p>
            </div>
        </div>
    </div>
`;