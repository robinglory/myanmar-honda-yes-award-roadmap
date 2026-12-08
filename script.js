let funnelChartInstance = null;
let archiveChartInstance = null;
let currentArchiveView = 'uni';

// Aligned 5-Stage Cohort Funnel Datasets (Strictly Anonymized)
const COHORT_DATASETS = {
    '2025': {
        labels: ['Est. Applied', 'Nominated', 'MM Essay', 'Interview', 'Awardees'],
        counts: [240, 58, 42, 10, 4],
        total: 240,
        colors: ['#a8a29e', '#4a6b82', '#57534e', '#8c6239', '#b8933f'],
        chartTitle: 'Selection Funnel (2025 Cohort)',
        chartBadge: '~240 \u2192 58 \u2192 42 \u2192 10 \u2192 4',
        chartDesc: 'စတင်လျှောက်ထားသူ ~၂၄၀ ဦးမှ တက္ကသိုလ်အဆင့် (၅၈ ဦး)၊ MAJA စာစီစာကုံး (၄၂ ဦး)၊ Final Interview (၁၀ ဦး) နှင့် နောက်ဆုံး Top 4 အထိ အဆင့်ဆင့် လျော့နည်းသွားပုံ။',
        cards: [
            { label: 'Total Applied (Est.)', val: '~၂၄၀', unit: 'ဦး', sub: '~40 / Uni (6 TUs)', highlight: false },
            { label: 'Uni Nominated', val: '၅၈', unit: 'ဦး', sub: '၂၄.၂% Shortlisted', highlight: true },
            { label: 'MM Essay Pass', val: '၄၂', unit: 'ဦး', sub: '၁၇.၅% (72.4% of 58)', highlight: false },
            { label: 'Final Interview', val: '၁၀', unit: 'ဦး', sub: '၄.၂% Finalists', highlight: false },
            { label: '2025 AWARDEES', val: '၄', unit: 'ဦး', sub: '၁.၇% Final Selection', highlight: false }
        ]
    },
    '2021': {
        labels: ['Applied', 'MM Essay', 'EN Judges', 'Finalists', 'Awardees'],
        counts: [183, 40, 15, 10, 4],
        total: 183,
        colors: ['#a8a29e', '#4a6b82', '#57534e', '#8c6239', '#b8933f'],
        chartTitle: 'အဆင့်ဆင့် ရွေးချယ်ခံရမှု အချိုးအစား (၂၀၂၁ မှတ်တမ်း)',
        chartBadge: '183 \u2192 40 \u2192 15 \u2192 10 \u2192 4',
        chartDesc: 'MAJA ဆီ တိုက်ရိုက်လျှောက်ထားခဲ့ရတဲ့ ၂၀၂၁ ခုနှစ် မှတ်တမ်းအရ စတင်လျှောက်ထားသူ ၁၈၃ ဦးကနေ နောက်ဆုံး Top 4 အထိ တစ်ဆင့်ချင်း ဘယ်လိုယှဉ်ပြိုင်ရွေးချယ်ခံရလဲဆိုတာ ပြထားပါတယ်။',
        cards: [
            { label: 'စတင်လျှောက်ထားသူ', val: '၁၈၃', unit: 'ဦး', sub: 'MAJA သို့ တိုက်ရိုက်လျှောက်ထားမှု', highlight: false },
            { label: 'မြန်မာစာစီစာကုံး အောင်မြင်သူ', val: '၄၀', unit: 'ဦး', sub: '၂၁.၉% အောင်မြင်', highlight: true },
            { label: 'English Essay ဆန်ခါတင်', val: '၁၅', unit: 'ဦး', sub: 'အကဲဖြတ်ဒိုင်များထံ ရောက်ရှိ', highlight: false },
            { label: 'Final Interview ဖြေဆိုခွင့်ရသူ', val: '၁၀', unit: 'ဦး', sub: 'နောက်ဆုံး ဆန်ခါတင် ၁၀ ဦး', highlight: false },
            { label: '၂၀၂၁ ဆုရရှိသူ', val: '၄', unit: 'ဦး', sub: 'စုစုပေါင်းရဲ့ ၂.၂% သာ ရွေးချယ်ခံရ', highlight: false }
        ]
    }
};


const ARCHIVE_DATASETS = {
    'uni': {
        labels: ['YTU', 'WYTU', 'TU (Thanlyin)', 'TU (Mandalay)', 'MTU', 'TU (Hmawbi)'],
        counts: [12, 8, 6, 5, 4, 1],
        colors: ['#b8933f', '#c9a44c', '#4a6b82', '#2f6f5e', '#8c6239', '#78716c'],
        barThickness: 20,
        desc: '၂၀၁၆–၂၀၁၇ (တစ်နှစ် ၂ ဦး) နှင့် ၂၀၁၈–၂၀၂၅ (တစ်နှစ် ၄ ဦး) စုစုပေါင်း ဆုရရှိသူ <strong>၃၆ ဦး</strong> တွင် သတ်မှတ်တက္ကသိုလ် ၆ ခုလုံး ပါဝင်ပါသည်။'
    },
    'major': {
        labels: [
            'Civil Eng.',
            'Chemical Eng.',
            'Electronic / EC',
            'Mechatronic Eng.',
            'Mechanical Eng.',
            'IT / CEIT',
            'Electrical Power',
            'Architecture',
            'Nuclear Eng.'
        ],
        counts: [12, 5, 4, 4, 4, 3, 2, 1, 1],
        colors: [
            '#b8933f', '#2f6f5e', '#4a6b82', '#8c6239',
            '#57534e', '#78716c', '#6b7280', '#9a782e', '#3f6212'
        ],
        barThickness: 14,
        desc: 'ဆုရရှိသူ စုစုပေါင်း <strong> ၃၆ ဦး </strong> ဟာ မေဂျာတစ်ခုတည်းက မဟုတ်ဘဲ <strong>အင်ဂျင်နီယာနဲ့ ဗိသုကာ ဘာသာရပ် ၉ မျိုး ကနေ </strong> ရွေးချယ်ခံခဲ့ရတာ ဖြစ်ပါတယ်။'
    }
};

// 1. MARKDOWN FETCH, RENDER & STICKY TOC
async function viewMarkdown(filename, title) {
    const titleEl = document.getElementById('mdModalTitle');
    const bodyEl = document.getElementById('mdModalBody');
    const modalEl = document.getElementById('markdownModal');
    if (!titleEl || !bodyEl || !modalEl) return;

    titleEl.innerHTML = `<i class="bi bi-file-earmark-text me-2"></i>${title}`;
    bodyEl.innerHTML = `
        <div class="text-center my-5 py-5">
            <div class="spinner-border text-warning" style="width: 2.5rem; height: 2.5rem;" role="status"></div>
            <p class="mt-3 text-muted fw-bold">စာတမ်းအချက်အလက်များကို ခေါ်ယူပြင်ဆင်နေပါသည်...</p>
        </div>`;

    const mdModal = new bootstrap.Modal(modalEl);
    mdModal.show();

    try {
        const response = await fetch(filename);
        if (!response.ok) throw new Error("ဖိုင်ရှာမတွေ့ပါ သို့မဟုတ် လမ်းကြောင်းမှားယွင်းနေပါသည်။");

        const text = await response.text();
        bodyEl.innerHTML = marked.parse(text);

        const headings = bodyEl.querySelectorAll('h1, h2, h3');
        if (headings.length > 0) {
            let tocHTML = `
                <div class="toc-container mb-4 p-3 rounded-3" style="background: rgba(28, 25, 23, 0.05); border: 1px solid var(--border-color);">
                    <details>
                        <summary class="fw-bold" style="cursor: pointer; color: var(--dark-charcoal); list-style: none;">
                            <i class="bi bi-list-nested me-2" style="color: var(--accent-gold);"></i>မာတိကာ (Table of Contents)
                            <i class="bi bi-chevron-down ms-2" style="font-size: 0.78rem;"></i>
                        </summary>
                        <ul class="mt-3 mb-0" style="list-style: none; padding-left: 10px; border-left: 2px solid var(--accent-gold);">`;

            headings.forEach((h, index) => {
                const id = `heading-${index}`;
                h.id = id;
                const indent = (h.tagName === 'H3' || h.tagName === 'H4') ? 'ms-4' : 'ms-2';
                const fontSize = (h.tagName === 'H3' || h.tagName === 'H4') ? '0.8rem' : '0.88rem';
                const fontWeight = h.tagName === 'H2' ? 'fw-bold' : '';

                tocHTML += `<li class="mb-2 ${indent}"><a href="#${id}" class="text-decoration-none toc-link ${fontWeight}" style="color: var(--text-color); font-size: ${fontSize};">${h.innerText}</a></li>`;
            });

            tocHTML += `</ul></details></div>`;
            bodyEl.insertAdjacentHTML('afterbegin', tocHTML);
        }
    } catch (error) {
        bodyEl.innerHTML = `
            <div class="alert alert-danger p-4 rounded-3">
                <h6 class="fw-bold"><i class="bi bi-exclamation-triangle-fill me-2"></i>စာတမ်း ဖွင့်ရှု၍ မရပါ</h6>
                <p class="mb-2"><strong>Error:</strong> ${error.message}</p>
                <hr>
                <p class="small mb-0">
                    <strong>သတိပြုရန် (For Local Testing):</strong> ကွန်ပျူတာပေါ်တွင် <code>file:///...</code> ဖြင့် တိုက်ရိုက်ဖွင့်ထားပါက Browser ၏ CORS Policy ကြောင့် ဖိုင်ဖတ်ခွင့် ပိတ်ထားတတ်ပါသည်။<br><br>
                    - <strong>VS Code Live Server</strong> ဖြင့် ဖွင့်ကြည့်ပါ၊ သို့မဟုတ်<br>
                    - <strong>GitHub Pages</strong> ပေါ်တင်လိုက်ပါက 100% ပုံမှန် အလုပ်လုပ်ပါမည်။
                </p>
            </div>`;
    }
}

// 2. CHARTS & INTERACTIVE SWITCHERS
function getChartThemeColors() {
    const isDark = document.body.classList.contains('dark-mode');
    return {
        tickColor: isDark ? '#a8a29e' : '#57534e',
        gridColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(120, 113, 108, 0.14)'
    };
}

function renderFunnelChart(cohortKey) {
    const funnelCanvas = document.getElementById('hondaFunnelChart');
    if (!funnelCanvas || typeof Chart === 'undefined') return;

    const ds = COHORT_DATASETS[cohortKey] || COHORT_DATASETS['2025'];
    const theme = getChartThemeColors();

    if (funnelChartInstance) {
        funnelChartInstance.destroy();
    }

    funnelChartInstance = new Chart(funnelCanvas, {
        type: 'bar',
        data: {
            labels: ds.labels,
            datasets: [{
                label: 'Candidates',
                data: ds.counts,
                backgroundColor: ds.colors,
                borderRadius: 6,
                barThickness: 28
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const val = ctx.raw;
                            const pct = ((val / ds.total) * 100).toFixed(1);
                            const prefix = (cohortKey === '2025' && ctx.dataIndex === 0) ? '~' : '';
                            return ` ${prefix}${val} ဦး (${pct}%)`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: theme.tickColor },
                    grid: { color: theme.gridColor }
                },
                x: {
                    ticks: { color: theme.tickColor, font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });
}

function renderArchiveChart(viewKey) {
    const archiveCanvas = document.getElementById('hondaArchiveChart');
    if (!archiveCanvas || typeof Chart === 'undefined') return;

    const ds = ARCHIVE_DATASETS[viewKey] || ARCHIVE_DATASETS['uni'];
    const theme = getChartThemeColors();

    if (archiveChartInstance) {
        archiveChartInstance.destroy();
    }

    archiveChartInstance = new Chart(archiveCanvas, {
        type: 'bar',
        data: {
            labels: ds.labels,
            datasets: [{
                label: 'Awardees (2016–2025)',
                data: ds.counts,
                backgroundColor: ds.colors,
                borderRadius: 5,
                barThickness: ds.barThickness
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const val = ctx.raw;
                            const pct = ((val / 36) * 100).toFixed(1);
                            return ` ${val} ဦး (${pct}%)`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: { stepSize: 2, color: theme.tickColor },
                    grid: { color: theme.gridColor }
                },
                y: {
                    ticks: { color: theme.tickColor, font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });
}

function switchFunnelCohort(cohortKey) {
    const ds = COHORT_DATASETS[cohortKey];
    if (!ds) return;

    const btn2025 = document.getElementById('btnCohort2025');
    const btn2021 = document.getElementById('btnCohort2021');
    if (btn2025) btn2025.classList.toggle('active', cohortKey === '2025');
    if (btn2021) btn2021.classList.toggle('active', cohortKey === '2021');

    const titleEl = document.getElementById('funnelChartTitle');
    const badgeEl = document.getElementById('funnelChartBadge');
    const descEl = document.getElementById('funnelChartDesc');
    if (titleEl) titleEl.textContent = ds.chartTitle;
    if (badgeEl) badgeEl.innerHTML = ds.chartBadge;
    if (descEl) descEl.textContent = ds.chartDesc;

    ds.cards.forEach((card, idx) => {
        const i = idx + 1;
        const lbl = document.getElementById(`statLabel${i}`);
        const val = document.getElementById(`statVal${i}`);
        const sub = document.getElementById(`statSub${i}`);
        if (lbl) lbl.textContent = card.label;
        if (val) {
            const unitClass = i === 5 ? 'fs-6 fw-normal text-light' : 'fs-6 fw-normal text-muted';
            val.innerHTML = `${card.val} <span class="${unitClass}">${card.unit}</span>`;
        }
        if (sub) {
            sub.innerHTML = card.sub;
            if (i < 5) {
                if (card.highlight) {
                    sub.style.color = '#4a6b82';
                    sub.className = 'fw-bold';
                } else {
                    sub.style.color = '';
                    sub.className = 'text-secondary';
                }
            }
        }
    });

    renderFunnelChart(cohortKey);
}

function switchArchiveView(viewKey) {
    const ds = ARCHIVE_DATASETS[viewKey];
    if (!ds) return;
    currentArchiveView = viewKey;

    const btnUni = document.getElementById('btnArchiveUni');
    const btnMajor = document.getElementById('btnArchiveMajor');
    if (btnUni) btnUni.classList.toggle('active', viewKey === 'uni');
    if (btnMajor) btnMajor.classList.toggle('active', viewKey === 'major');

    const descEl = document.getElementById('archiveChartDesc');
    if (descEl) descEl.innerHTML = ds.desc;

    renderArchiveChart(viewKey);
}

document.addEventListener("DOMContentLoaded", function () {
    initTheme();

    if (typeof Chart !== 'undefined') {
        Chart.defaults.font.family = "'Noto Sans Myanmar', sans-serif";
        Chart.defaults.font.size = 10.5;
        renderFunnelChart('2025');
        renderArchiveChart('uni');
    }
});

// 3. DARK / LIGHT MODE TOGGLE (SYNCED WITH MEXT PORTAL & GISCUS)
function initTheme() {
    const savedTheme = localStorage.getItem('mext_theme');
    const icon = document.getElementById('themeIcon');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (icon) icon.className = 'bi bi-sun-fill';
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.getElementById('themeIcon');
    const isDark = document.body.classList.contains('dark-mode');

    if (isDark) {
        if (icon) icon.className = 'bi bi-sun-fill';
        localStorage.setItem('mext_theme', 'dark');
    } else {
        if (icon) icon.className = 'bi bi-moon-stars-fill';
        localStorage.setItem('mext_theme', 'light');
    }

    const activeCohort = document.getElementById('btnCohort2021')?.classList.contains('active') ? '2021' : '2025';
    renderFunnelChart(activeCohort);
    renderArchiveChart(currentArchiveView);

    const giscusTheme = isDark ? 'transparent_dark' : 'light';
    const iframe = document.querySelector('iframe.giscus-frame');
    if (iframe) {
        iframe.contentWindow.postMessage(
            { giscus: { setConfig: { theme: giscusTheme } } },
            'https://giscus.app'
        );
    }
}

// 4. COPY PORTAL LINK TO CLIPBOARD
function copyPortalLink() {
    const portalUrl = "https://robinglory.github.io/myanmar-honda-yes-award-roadmap/";
    navigator.clipboard.writeText(portalUrl).then(() => {
        const copyBtn = document.getElementById('copyBtn');
        const copyText = document.getElementById('copyText');
        if (!copyBtn || !copyText) return;

        copyBtn.style.backgroundColor = "#2f6f5e";
        copyBtn.style.color = "#ffffff";
        copyText.innerHTML = "Copied!";

        setTimeout(() => {
            copyBtn.style.backgroundColor = "";
            copyBtn.style.color = "";
            copyText.innerHTML = "Copy Link";
        }, 2500);
    });
}

// 5. SCROLL PROGRESS BAR
window.addEventListener("scroll", updateProgressBar);

function updateProgressBar() {
    const bar = document.getElementById("myBar");
    if (!bar) return;

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;

    bar.style.width = scrolled + "%";
}

// 6. DYNAMIC READ TIME CALCULATOR
function calculateReadTime(text) {
    let cleanText = text.replace(/!\[.*?\]\(.*?\)/g, '');
    cleanText = cleanText.replace(/\[.*?\]\(.*?\)/g, '');
    cleanText = cleanText.replace(/[#*`>_~-]/g, '');
    cleanText = cleanText.replace(/\s+/g, '');

    const readTime = Math.ceil(cleanText.length / 400);
    return readTime < 1 ? 1 : readTime;
}

async function fetchAndInjectReadTime(filename, elementId) {
    try {
        const response = await fetch(filename);
        if (!response.ok) return;
        const text = await response.text();

        const time = calculateReadTime(text);
        const targetElement = document.getElementById(elementId);
        if (targetElement) {
            targetElement.innerHTML = `<i class="bi bi-clock-history me-1"></i> ${time} min read`;
        }
    } catch (error) {
        console.error("Read time calculation failed for:", filename);
    }
}