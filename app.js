/* =========================================================
   AI CENTRAL - INTERACTIVE LOGIC, ICONS & FLOWING WAVE MATRIX
   ========================================================= */

function initLiveBackground() {
    if (document.getElementById("aiLiveBg")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "aiLiveBg";
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    let width, height;
    let time = 0;
    const mouse = { x: -1000, y: -1000 };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        time += 0.012;

        const spacing = 54;
        const cols = Math.ceil(width / spacing) + 2;
        const rows = Math.ceil(height / spacing) + 2;

        for (let r = 0; r < rows; r++) {
            ctx.beginPath();
            for (let c = 0; c < cols; c++) {
                const baseX = c * spacing;
                const baseY = r * spacing;

                const wave =
                    Math.sin(c * 0.2 + time) * 8 +
                    Math.cos(r * 0.22 + time * 0.75) * 8;

                const dx = mouse.x - baseX;
                const dy = mouse.y - baseY;
                const dist = Math.hypot(dx, dy);
                const pull = dist < 160 ? (1 - dist / 160) * 14 : 0;

                const x = baseX - (dx / (dist || 1)) * pull;
                const y = baseY + wave - (dy / (dist || 1)) * pull;

                if (c === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            const isGold = r % 3 === 0;
            ctx.strokeStyle = isGold
                ? "rgba(253, 230, 138, 0.055)"
                : "rgba(148, 163, 184, 0.05)";
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        for (let r = 0; r < rows; r += 2) {
            for (let c = 0; c < cols; c += 2) {
                const baseX = c * spacing;
                const baseY =
                    r * spacing +
                    Math.sin(c * 0.2 + time) * 8 +
                    Math.cos(r * 0.22 + time * 0.75) * 8;

                const dist = Math.hypot(mouse.x - baseX, mouse.y - baseY);
                const glow = dist < 180 ? (1 - dist / 180) * 0.45 : 0.09;

                ctx.beginPath();
                ctx.arc(baseX, baseY, dist < 180 ? 2 : 1.1, 0, Math.PI * 2);
                ctx.fillStyle =
                    dist < 180
                        ? `rgba(253, 230, 138, ${glow})`
                        : `rgba(226, 232, 240, ${glow})`;
                ctx.fill();
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);
    resize();
    animate();
}

function cleanFooter() {
    const pattern = /v\.\s*mondia|mondia\s*\(bsit|bsit\s*4/i;
    const footer = document.querySelector("footer");
    if (!footer) return;

    footer.querySelectorAll("li, p, div, span, small, strong").forEach((el) => {
        if (el.children.length === 0 && pattern.test(el.textContent)) {
            el.remove();
        }
    });

    const walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
        if (pattern.test(node.nodeValue)) {
            textNodes.push(node);
        }
    }
    textNodes.forEach((tn) => tn.remove());

    let sibling = footer.nextSibling;
    while (sibling) {
        const next = sibling.nextSibling;
        if (pattern.test(sibling.textContent || "")) {
            sibling.remove();
        }
        sibling = next;
    }
}

function renderLogoBadge(tool, size = 48) {
    const style = `width:${size}px;height:${size}px;font-size:${size > 54 ? "1.35rem" : "1rem"};`;

    const icons = {
        "deepseek": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3c-4.5 0-8 3.2-8 7.5 0 2.6 1.2 4.8 3 6.2-.2 1.5-.8 2.8-1.8 3.8 2.2.2 4.3-.5 5.8-1.8.3 0 .7.1 1 .1 5 0 9-3.6 9-8.1S17 3 12 3z"/>
                <circle cx="15" cy="9.5" r="1.2" fill="#fde68a" stroke="none"/>
            </svg>
        `,
        "claude": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round">
                <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/>
            </svg>
        `,
        "gemini": `
            <svg viewBox="0 0 24 24" fill="#fde68a">
                <path d="M12 2C12 7.8 16.2 12 22 12C16.2 12 12 16.2 12 22C12 16.2 7.8 12 2 12C7.8 12 12 7.8 12 2Z"/>
            </svg>
        `,
        "github-copilot": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="6" width="16" height="12" rx="6"/>
                <circle cx="9.5" cy="12" r="1.4" fill="#fde68a" stroke="none"/>
                <circle cx="14.5" cy="12" r="1.4" fill="#fde68a" stroke="none"/>
            </svg>
        `,
        "chatgpt": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="8"/>
                <path d="M12 4v16M5.1 8l13.8 8M18.9 8L5.1 16"/>
            </svg>
        `,
        "midjourney": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 17c3-5 6-7 9-4s6 1 9-5"/>
                <path d="M4 20h16"/>
            </svg>
        `,
        "jasper-ai": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3z"/>
            </svg>
        `,
        "runway-ml": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <polygon points="10,9 16,12 10,15" fill="#fde68a" stroke="none"/>
            </svg>
        `,
        "surfer-seo": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 17l6-6 4 4 8-8"/>
                <path d="M17 7h4v4"/>
            </svg>
        `,
        "buffer-ai": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12,3 21,8 12,13 3,8"/>
                <polyline points="3,13 12,18 21,13"/>
                <polyline points="3,18 12,23 21,18"/>
            </svg>
        `,
        "canva-magic": `
            <svg viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="8"/>
                <path d="M14.5 9.5l-5 5M9.5 9.5h.01M14.5 14.5h.01"/>
            </svg>
        `
    };

    if (tool.logoUrl) {
        return `
            <div class="tool-logo" style="${style}" aria-label="${tool.name} logo">
                <img src="${tool.logoUrl}" alt="${tool.name} logo" onerror="this.parentElement.innerHTML=${JSON.stringify(icons[tool.id] || tool.logo)}">
            </div>
        `;
    }

    const content = icons[tool.id] || tool.logo;
    return `<div class="tool-logo" style="${style}" aria-label="${tool.name} icon">${content}</div>`;
}

function attachCardSpotlights() {
    const cards = document.querySelectorAll(".tool-card");
    cards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initLiveBackground();
    cleanFooter();

    // 1. Landing Page Directory, Search & Category Filtering
    const toolsGrid =
        document.getElementById("toolsGrid") ||
        document.querySelector(".tools-grid");
    const searchInput =
        document.getElementById("searchInput") ||
        document.querySelector(".search-container input") ||
        document.querySelector('input[type="search"], input[type="text"]');
    const searchBtn =
        document.getElementById("searchBtn") ||
        document.querySelector(".search-container button");
    const categoryButtons = document.querySelectorAll(".cat-btn");

    let activeCategory = "All";
    let searchQuery = searchInput ? searchInput.value : "";

    function renderToolCards() {
        if (!toolsGrid || typeof AI_TOOLS === "undefined") return;

        const query = (searchQuery || "").toLowerCase().trim();

        const filteredTools = AI_TOOLS.filter((tool) => {
            const matchesCategory =
                activeCategory === "All" ||
                tool.category.toLowerCase() === activeCategory.toLowerCase();

            const searchableText = [
                tool.name,
                tool.shortDesc,
                tool.overview,
                tool.category,
                tool.bestFor,
                tool.pricingType,
                ...(tool.bestUses || []),
                ...(tool.features || [])
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch = !query || searchableText.includes(query);

            return matchesCategory && matchesSearch;
        });

        if (filteredTools.length === 0) {
            toolsGrid.innerHTML = `
                <div class="content-box" style="grid-column: 1 / -1; text-align: center;">
                    <h3>No AI tools matched your search</h3>
                    <p style="margin-top: 0.4rem;">Try searching a different keyword or selecting "All Tools".</p>
                </div>
            `;
            return;
        }

        toolsGrid.innerHTML = filteredTools.map((tool) => `
            <article class="tool-card">
                <div>
                    <div class="card-header">
                        ${renderLogoBadge(tool, 48)}
                        <div class="tool-title-group">
                            <h3>${tool.name}</h3>
                            <span class="tool-category-tag">${tool.category} Category</span>
                        </div>
                    </div>
                    <div class="card-badges">
                        <span class="badge-best">${tool.bestFor}</span>
                        <span class="badge-price">${tool.pricingType}</span>
                    </div>
                    <p class="card-desc">${tool.shortDesc}</p>
                </div>
                <div class="card-actions">
                    <a href="tool-details.html?id=${tool.id}" class="btn-primary">View Details</a>
                    <a href="compare.html?tool1=${tool.id}" class="btn-secondary" title="Compare ${tool.name}">Compare</a>
                </div>
            </article>
        `).join("");

        attachCardSpotlights();
    }

    function applySearch() {
        searchQuery = searchInput ? searchInput.value : "";
        renderToolCards();
    }

    if (toolsGrid) {
        renderToolCards();

        categoryButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                categoryButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeCategory = btn.getAttribute("data-category") || "All";
                renderToolCards();
            });
        });

        if (searchInput) {
            searchInput.addEventListener("input", applySearch);
            searchInput.addEventListener("keyup", applySearch);
            searchInput.addEventListener("change", applySearch);
            searchInput.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    applySearch();
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener("click", (e) => {
                e.preventDefault();
                applySearch();
            });
        }

        const searchForm = searchInput ? searchInput.closest("form") : null;
        if (searchForm) {
            searchForm.addEventListener("submit", (e) => {
                e.preventDefault();
                applySearch();
            });
        }
    }

    // 2. AI Tool Details Page Renderer
    const detailsContainer = document.getElementById("toolDetailsContainer");
    if (detailsContainer && typeof AI_TOOLS !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const toolId = params.get("id") || AI_TOOLS[0].id;
        const tool = AI_TOOLS.find((t) => t.id === toolId) || AI_TOOLS[0];

        document.title = `${tool.name} Review, Features & Pricing | AI Central`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute("content", `${tool.name} (${tool.bestFor}) - ${tool.shortDesc}`);
        }

        detailsContainer.innerHTML = `
            <div class="details-card">
                <div class="details-top">
                    <div style="display: flex; gap: 1rem; align-items: center;">
                        ${renderLogoBadge(tool, 60)}
                        <div>
                            <span class="badge-best">${tool.bestFor}</span>
                            <h1 style="margin-top: 0.4rem; color: #ffffff;">${tool.name}</h1>
                            <div class="details-meta">
                                <span><strong>Category:</strong> ${tool.category}</span>
                                <span><strong>Pricing Model:</strong> ${tool.pricingType}</span>
                                <span><strong>Last Updated:</strong> ${tool.lastUpdated}</span>
                            </div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                        <a href="${tool.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">Visit Official Website &rarr;</a>
                        <a href="compare.html?tool1=${tool.id}" class="btn-secondary">Compare Tool</a>
                    </div>
                </div>

                <div>
                    <h2 style="font-size: 1.18rem; margin-bottom: 0.5rem; color: #ffffff;">Overview</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 1.2rem;">${tool.overview}</p>
                </div>

                <div class="details-grid">
                    <div class="info-panel">
                        <h3>Best Uses</h3>
                        <ul>${tool.bestUses.map((item) => `<li>${item}</li>`).join("")}</ul>
                    </div>

                    <div class="info-panel">
                        <h3>Key Features</h3>
                        <ul>${tool.features.map((item) => `<li>${item}</li>`).join("")}</ul>
                    </div>

                    <div class="info-panel panel-strengths">
                        <h3>Strengths (Advantages)</h3>
                        <ul>${tool.strengths.map((item) => `<li>${item}</li>`).join("")}</ul>
                    </div>

                    <div class="info-panel panel-weaknesses">
                        <h3>Weaknesses (Disadvantages)</h3>
                        <ul>${tool.weaknesses.map((item) => `<li>${item}</li>`).join("")}</ul>
                    </div>
                </div>

                <div class="info-panel" style="margin-top: 1rem;">
                    <h3>Subscription Pricing</h3>
                    <p style="color: var(--text-secondary);">${tool.pricingDetails}</p>
                </div>

                <div style="margin-top: 1.5rem;">
                    <a href="index.html" class="btn-secondary">&larr; Back to AI Directory</a>
                </div>
            </div>
        `;
    }

    // 3. Compare AI Tools Page Renderer
    const select1 = document.getElementById("compareTool1");
    const select2 = document.getElementById("compareTool2");
    const select3 = document.getElementById("compareTool3");
    const compareTableBody = document.getElementById("compareTableBody");

    if (select1 && select2 && compareTableBody && typeof AI_TOOLS !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const preselected1 = params.get("tool1") || AI_TOOLS[0].id;
        const preselected2 = params.get("tool2") || AI_TOOLS[1].id;

        function populateSelect(selectEl, includeNone = false) {
            let options = includeNone ? `<option value="">-- Optional 3rd Tool --</option>` : "";
            options += AI_TOOLS.map((t) => `<option value="${t.id}">${t.name} (${t.category})</option>`).join("");
            selectEl.innerHTML = options;
        }

        populateSelect(select1, false);
        populateSelect(select2, false);
        populateSelect(select3, true);

        select1.value = preselected1;
        select2.value = preselected2;
        select3.value = "";

        function renderComparison() {
            const selectedIds = [select1.value, select2.value, select3.value].filter(Boolean);
            const selectedTools = selectedIds.map((id) => AI_TOOLS.find((t) => t.id === id));

            const headerRow = document.getElementById("compareHeaderRow");
            headerRow.innerHTML = `<th>Criteria</th>` + selectedTools.map((t) => `<th>${t.name}</th>`).join("");

            const rows = [
                { label: "Category", getVal: (t) => t.category },
                { label: "Best For Label", getVal: (t) => `<span class="badge-best">${t.bestFor}</span>` },
                { label: "Pricing Type", getVal: (t) => t.pricingType },
                { label: "Subscription Pricing", getVal: (t) => t.pricingDetails },
                { label: "Key Features", getVal: (t) => `<ul style="padding-left:1.1rem;">${t.features.map((f) => `<li>${f}</li>`).join("")}</ul>` },
                { label: "Strengths", getVal: (t) => `<ul style="padding-left:1.1rem;">${t.strengths.map((s) => `<li>${s}</li>`).join("")}</ul>` },
                { label: "Weaknesses", getVal: (t) => `<ul style="padding-left:1.1rem;">${t.weaknesses.map((w) => `<li>${w}</li>`).join("")}</ul>` },
                { label: "Last Updated", getVal: (t) => t.lastUpdated },
                { label: "Official Website", getVal: (t) => `<a href="${t.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-block;">Visit Site</a>` }
            ];

            compareTableBody.innerHTML = rows.map((row) => `
                <tr>
                    <td><strong>${row.label}</strong></td>
                    ${selectedTools.map((t) => `<td>${row.getVal(t)}</td>`).join("")}
                </tr>
            `).join("");
        }

        renderComparison();
        [select1, select2, select3].forEach((sel) => sel.addEventListener("change", renderComparison));
    }

    // 4. Subscription Pricing Page Renderer
    const pricingTableBody = document.getElementById("pricingTableBody");
    if (pricingTableBody && typeof AI_TOOLS !== "undefined") {
        pricingTableBody.innerHTML = AI_TOOLS.map((tool) => `
            <tr>
                <td><strong>${tool.name}</strong></td>
                <td>${tool.category}</td>
                <td><span class="badge-price">${tool.pricingType}</span></td>
                <td>${tool.pricingDetails}</td>
                <td><a href="tool-details.html?id=${tool.id}" class="btn-primary" style="display:inline-block;">Details</a></td>
            </tr>
        `).join("");
    }
});