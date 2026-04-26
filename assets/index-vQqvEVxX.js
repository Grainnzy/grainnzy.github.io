(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))u(a);new MutationObserver(a=>{for(const t of a)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&u(r)}).observe(document,{childList:!0,subtree:!0});function f(a){const t={};return a.integrity&&(t.integrity=a.integrity),a.referrerPolicy&&(t.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?t.credentials="include":a.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function u(a){if(a.ep)return;a.ep=!0;const t=f(a);fetch(a.href,t)}})();const i={name:"GrainnZy",heroEyebrow:"Cloud Kitchen • Protein-Rich Meals • Clean Eating",heroTitle:"Healthy food should not feel like a punishment.",heroText:"GrainnZy makes balanced eating feel crave-worthy with bold flavor, solid nutrition, and real food that fits your lifestyle.",heroPills:["Fuel your fitness","Protein-rich meals","Clean eating"],heroStats:[{value:"4",label:"launch menu items"},{value:"100%",label:"flavor-first mindset"},{value:"0",label:"bland meal energy"}],missionTitle:"Make healthy eating something you actually look forward to.",missionText:"At GrainnZy, we believe nutrition should be balanced, not boring. Protein should fuel you, not force you. Taste should never be compromised.",principles:["No extreme diets.","No bland meals.","Just real food that fits your lifestyle."],contactEmail:"grainnzy@gmail.com",launchHighlights:["Available on Zomato","Available on Swiggy","Freshly built portions","Smart protein choices"]},p=[{name:"High Protein Cold Coffee",tag:"Refreshing • Protein boost",description:"A chilled, smooth coffee hit with a functional protein lift for busy mornings and post-workout recovery.",image:"assets/images/protein_coldcoffee.png",fallback:"Cold Coffee",variant:""},{name:"Protein Pizza Sandwich",tag:"Hearty • Portable • Filling",description:"A high-protein sandwich with pizza-inspired flavor, built to feel indulgent while still working for your routine.",image:"assets/images/protein_pizza_sandwich.png",fallback:"Pizza Sandwich",variant:"menu-image-third"},{name:"Protein Muesli",tag:"Crunchy • Balanced • Satisfying",description:"A nourishing bowl layered with texture, clean ingredients, and the kind of protein that keeps you full longer.",image:"assets/images/protein_muesli.png",fallback:"Muesli Bowl",variant:"menu-image-alt"},{name:"Panner Tikki",tag:"Savory • Protein-rich • Snackable",description:"A satisfying, protein-forward tikki option made for quick hunger fixes, lighter meals, and repeat cravings.",image:"assets/images/protein_panner_tikki.png",fallback:"Panner Tikki",variant:"menu-image-fourth"}],y=[{id:"01",title:"Balanced nutrition",description:"Meals designed to support energy, satiety, and consistency without overcomplicating your day."},{id:"02",title:"High-protein focus",description:"Smart protein choices for recovery, fitness goals, and everyday strength with food you will want to finish."},{id:"03",title:"Zero punishment energy",description:"Everything about the brand rejects the idea that healthy eating needs to be strict, dry, or joyless."}],w=[{title:"Fast to choose",description:"Short, focused menu choices make ordering easier on mobile and faster when you are busy."},{title:"Built for routines",description:"Good for office lunches, gym recovery, light dinners, and health-conscious cravings."},{title:"Feels rewarding",description:"The brand tone and the menu are both designed to feel aspirational instead of restrictive."}],x=["Gym-goers who want simple recovery meals","Busy professionals who need cleaner lunch options","Students who want energizing food without heavy meals","Anyone who wants healthy food with real flavor"],m=e=>`/${e}`,$=e=>`
    <article class="menu-card reveal">
        <button
            class="menu-image-trigger"
            type="button"
            aria-label="View ${e.name} image in full size"
            data-image="${m(e.image)}"
            data-title="${e.name}"
        >
            <div class="menu-image ${e.variant}">
                <div class="menu-image-surface">
                    <img src="${m(e.image)}" alt="${e.name}" loading="lazy">
                </div>
                <span class="menu-image-hint">Tap to enlarge</span>
                <div class="fallback-copy">
                    <span>${e.fallback}</span>
                </div>
            </div>
        </button>
        <div class="menu-copy">
            <p class="menu-tag">${e.tag}</p>
            <h3>${e.name}</h3>
            <p>${e.description}</p>
        </div>
    </article>
`,k=e=>`
    <article class="promise-card reveal">
        <span>${e.id}</span>
        <h3>${e.title}</h3>
        <p>${e.description}</p>
    </article>
`,S=e=>`
    <article class="experience-card reveal">
        <h3>${e.title}</h3>
        <p>${e.description}</p>
    </article>
`,E=()=>`
    <div class="site-shell">
        <header class="topbar">
            <a class="brand" href="#home" aria-label="${i.name} home">
                <span class="brand-mark">Gz</span>
                <span class="brand-text">${i.name}</span>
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
                    <p class="eyebrow">${i.heroEyebrow}</p>
                    <h1>${i.heroTitle}</h1>
                    <p class="hero-text">${i.heroText}</p>

                    <div class="hero-pills" aria-label="Brand highlights">
                        ${i.heroPills.map(e=>`<span>${e}</span>`).join("")}
                    </div>

                    <div class="hero-actions">
                        <a class="button button-primary" href="#menu">Explore the menu</a>
                        <a class="button button-secondary" href="#about">Read the mission</a>
                    </div>

                    <div class="hero-stats" aria-label="GrainnZy quick stats">
                        ${i.heroStats.map(e=>`
                                    <div class="hero-stat">
                                        <strong>${e.value}</strong>
                                        <span>${e.label}</span>
                                    </div>
                                `).join("")}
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
                        <p class="metric">${p.length}</p>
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
                    ${w.map(S).join("")}
                </div>
            </section>

            <section class="menu-section reveal" id="menu">
                <div class="section-heading">
                    <p class="eyebrow">Featured menu</p>
                    <h2>Protein-forward picks that still taste like a reward.</h2>
                </div>

                <div class="menu-grid">
                    ${p.map($).join("")}
                </div>
            </section>

            <section class="story-section reveal" id="about">
                <div class="story-card story-card-large">
                    <p class="eyebrow">Our mission</p>
                    <h2>${i.missionTitle}</h2>
                    <p>${i.missionText}</p>
                </div>

                <div class="story-card story-card-list">
                    <p class="eyebrow">What we stand for</p>
                    <ul>
                        ${i.principles.map(e=>`<li>${e}</li>`).join("")}
                    </ul>
                </div>
            </section>

            <section class="audience-section reveal">
                <div class="section-heading section-heading-tight">
                    <p class="eyebrow">Who it is for</p>
                    <h2>Clean eating that adapts to real routines.</h2>
                </div>

                <div class="audience-grid">
                    ${x.map(e=>`
                                <article class="audience-pill reveal">
                                    <p>${e}</p>
                                </article>
                            `).join("")}
                </div>
            </section>

            <section class="promise-section reveal" id="promise">
                <div class="section-heading">
                    <p class="eyebrow">The GrainnZy promise</p>
                    <h2>Built for people who care about performance and flavor equally.</h2>
                </div>

                <div class="promise-grid">
                    ${y.map(k).join("")}
                </div>
            </section>

            <section class="launch-section reveal" id="orders">
                <div>
                    <p class="eyebrow">Now Taking Orders</p>
                    <h2>Order fresh, protein-rich meals directly from GrainnZy.</h2>
                    <p>
                        Orders are available on <strong>Zomato</strong> and <strong>Swiggy</strong>. For any queries, email us at <strong>${i.contactEmail}</strong>.
                    </p>
                    <div class="launch-badges" aria-label="Launch highlights">
                        ${i.launchHighlights.map(e=>`<span>${e}</span>`).join("")}
                    </div>
                </div>

                <div class="launch-actions">
                    <a class="button button-primary" href="mailto:${i.contactEmail}">Email us for queries</a>
                    <a class="button button-secondary" href="#menu">See featured items</a>
                </div>
            </section>
        </main>

        <div class="mobile-cta">
            <a class="button button-primary" href="#menu">View menu</a>
            <a class="button button-secondary" href="mailto:${i.contactEmail}">Contact</a>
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
`;document.querySelector("#app").innerHTML=E();const l=document.querySelector(".nav-toggle"),c=document.querySelector(".nav"),L=document.querySelectorAll(".reveal"),P=document.querySelectorAll(".menu-image-trigger"),o=document.querySelector(".image-lightbox"),g=document.querySelector(".image-lightbox-image"),T=document.querySelector(".image-lightbox-title"),v=document.querySelector(".image-lightbox-close"),q=document.querySelector(".image-lightbox-backdrop");let n=null;const b=new IntersectionObserver(e=>{e.forEach(s=>{s.isIntersecting&&(s.target.classList.add("is-visible"),b.unobserve(s.target))})},{threshold:.18,rootMargin:"0px 0px -40px 0px"});document.querySelectorAll(".menu-image img").forEach(e=>{e.addEventListener("error",()=>{e.parentElement.classList.add("is-fallback"),e.remove()})});const d=()=>{o.classList.remove("is-open"),o.setAttribute("aria-hidden","true"),document.body.classList.remove("lightbox-open"),n&&n.focus(),n=null},A=e=>{e.querySelector("img")&&(g.src=e.dataset.image,g.alt=e.dataset.title,T.textContent=e.dataset.title,o.classList.add("is-open"),o.setAttribute("aria-hidden","false"),document.body.classList.add("lightbox-open"),n=e,v.focus())};P.forEach(e=>{e.addEventListener("click",()=>{A(e)})});v.addEventListener("click",d);q.addEventListener("click",d);const h=()=>{c.classList.remove("is-open"),l.setAttribute("aria-expanded","false")};l.addEventListener("click",()=>{const e=c.classList.toggle("is-open");l.setAttribute("aria-expanded",String(e))});c.querySelectorAll("a").forEach(e=>{e.addEventListener("click",h)});window.addEventListener("resize",()=>{window.innerWidth>820&&h()});window.addEventListener("keydown",e=>{if(e.key==="Escape"){if(o.classList.contains("is-open")){d();return}h()}});L.forEach((e,s)=>{e.style.transitionDelay=`${Math.min(s*70,360)}ms`,b.observe(e)});
