/* =====================================================
   CAKRAWALA DATA NUSANTARA
   RUANG DATA PERHOTELAN INDONESIA
   ===================================================== */


/* DATASET ASLI - JANGAN UBAH NILAI */

const months = [
    "Januari", "Februari", "Maret", "April", "Mei",
    "Juni", "Juli", "Agustus", "September", "Oktober"
];

const provinces = [
["ACEH", [19.31,21.63,19.79,24.35,27.03,29.38,29.04,26.04,30.54,29.03]],
["SUMATERA UTARA", [42.92,40.67,41.58,42.01,44.06,46.90,45.39,42.85,40.45,42.99]],
["SUMATERA BARAT", [39.05,37.53,42.90,45.82,46.17,52.16,51.86,50.08,48.44,46.79]],
["RIAU", [46.86,41.46,40.25,45.49,47.18,51.52,51.18,49.99,47.28,49.36]],
["JAMBI", [47.38,45.69,46.23,52.66,53.04,57.37,52.59,53.43,55.40,55.35]],
["SUMATERA SELATAN", [45.45,44.59,45.53,51.37,50.10,55.16,51.97,50.57,51.16,54.33]],
["BENGKULU", [46.05,38.92,40.08,43.08,43.31,57.09,52.39,43.22,55.58,62.68]],
["LAMPUNG", [42.23,35.89,36.95,42.46,44.38,49.77,46.01,41.91,37.89,43.33]],
["KEP. BANGKA BELITUNG", [25.47,26.09,24.86,30.39,29.36,32.95,33.74,33.37,29.54,34.14]],
["KEP. RIAU", [46.03,44.20,42.05,46.60,48.72,53.23,50.21,48.53,50.08,49.28]],
["DKI JAKARTA", [52.50,51.72,43.97,54.80,53.85,55.47,58.28,55.88,58.18,60.32]],
["JAWA BARAT", [47.39,41.07,39.86,46.25,48.21,51.05,51.61,47.99,46.31,50.08]],
["JAWA TENGAH", [41.04,38.49,39.01,43.79,46.89,51.10,47.86,45.12,46.75,48.86]],
["DI YOGYAKARTA", [50.77,42.31,38.71,48.23,57.06,60.36,58.51,56.71,48.79,53.69]],
["JAWA TIMUR", [45.80,43.06,43.42,46.80,49.23,54.23,52.72,48.40,48.63,51.60]],
["BANTEN", [49.17,48.20,47.14,53.24,52.44,56.48,58.89,58.78,55.73,57.97]],
["BALI", [56.67,55.44,52.54,57.94,61.16,64.87,67.29,68.19,66.42,64.68]],
["NUSA TENGGARA BARAT", [35.01,31.78,31.26,36.06,41.07,44.86,51.54,51.79,44.86,47.16]],
["NUSA TENGGARA TIMUR", [27.70,31.04,33.29,40.97,46.02,50.72,54.55,52.35,49.03,46.66]],
["KALIMANTAN BARAT", [52.61,56.27,55.78,53.76,56.26,59.21,57.23,55.41,51.69,53.90]],
["KALIMANTAN TENGAH", [43.58,38.95,37.28,45.86,44.67,48.05,48.51,45.77,40.90,38.78]],
["KALIMANTAN SELATAN", [49.30,44.70,41.84,49.60,49.95,55.38,54.00,49.70,50.25,55.95]],
["KALIMANTAN TIMUR", [51.87,46.97,45.02,50.26,52.75,57.59,54.74,52.30,50.45,52.20]],
["KALIMANTAN UTARA", [36.25,48.99,35.08,50.01,49.88,59.21,53.95,55.92,56.96,57.53]],
["SULAWESI UTARA", [40.32,43.20,43.28,44.12,45.95,48.98,47.20,49.08,49.82,52.42]],
["SULAWESI TENGAH", [46.09,47.81,44.23,50.40,50.80,51.47,51.95,52.52,51.42,50.96]],
["SULAWESI SELATAN", [44.76,44.50,39.61,45.19,46.14,49.50,50.26,48.80,49.80,54.99]],
["SULAWESI TENGGARA", [30.67,28.70,25.11,39.04,36.67,40.94,36.75,35.16,37.19,41.97]],
["GORONTALO", [28.75,28.92,28.82,34.49,32.44,60.68,54.86,46.36,48.35,57.68]],
["SULAWESI BARAT", [19.38,18.20,14.99,31.24,29.81,32.91,31.33,26.15,36.22,30.34]],
["MALUKU", [31.23,32.92,34.24,35.18,30.19,27.82,27.18,24.55,30.18,37.44]],
["MALUKU UTARA", [43.27,39.86,38.42,41.77,44.22,45.65,45.12,50.14,51.26,51.64]],
["PAPUA BARAT", [35.32,44.00,30.69,41.85,43.79,45.78,44.42,38.32,39.96,51.36]],
["PAPUA BARAT DAYA", [44.73,42.66,40.74,49.32,43.84,42.60,43.87,41.19,48.08,57.75]],
["PAPUA", [41.50,34.78,38.91,37.39,41.55,40.28,46.22,40.48,42.78,45.96]],
["PAPUA SELATAN", [40.08,50.03,47.76,53.48,46.73,49.76,52.13,50.77,56.97,56.20]],
["PAPUA TENGAH", [30.43,32.30,31.82,29.58,36.53,36.25,37.91,35.05,37.14,38.49]],
["PAPUA PEGUNUNGAN", [21.25,14.24,13.02,38.16,20.54,20.55,18.33,26.55,21.80,20.28]]
];


/* =====================================================
   STATISTICAL PROCESSING
   ===================================================== */

const average = arr =>
    arr.reduce((sum, value) => sum + value, 0) / arr.length;

const standardDeviation = arr => {
    const mean = average(arr);

    const variance = arr.reduce(
        (sum, value) => sum + Math.pow(value - mean, 2),
        0
    ) / arr.length;

    return Math.sqrt(variance);
};

const formatNumber = value =>
    Number(value).toFixed(2).replace(".", ",");

const processed = provinces.map(([name, values]) => ({
    name,
    average: average(values),
    min: Math.min(...values),
    max: Math.max(...values),
    sd: standardDeviation(values),
    values
}));

const monthlyAverage = months.map((_, index) =>
    average(provinces.map(province => province[1][index]))
);

const overallAverage = average(monthlyAverage);


/* =====================================================
   DOM HELPERS
   ===================================================== */

const $ = selector => document.querySelector(selector);

const $$ = selector => document.querySelectorAll(selector);


/* =====================================================
   HERO STATISTICS
   ===================================================== */

function updateHero() {

    const averageElement = $("#heroAverage");
    const countElement = $("#heroProvinceCount");
    const productAverage = $("#productAverage");

    if (averageElement) {
        averageElement.textContent = formatNumber(overallAverage) + "%";
    }

    if (countElement) {
        countElement.textContent = provinces.length;
    }

    if (productAverage) {
        productAverage.textContent = formatNumber(overallAverage) + "%";
    }

    drawSparkline();
    renderProductBars();
}


function drawSparkline() {

    const canvas = $("#heroSparkline");

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    const ctx = canvas.getContext("2d");

    ctx.scale(ratio, ratio);

    const width = rect.width;
    const height = rect.height;

    const min = Math.min(...monthlyAverage) - 3;
    const max = Math.max(...monthlyAverage) + 3;

    const points = monthlyAverage.map((value, index) => ({
        x: index / (monthlyAverage.length - 1) * width,
        y: height - ((value - min) / (max - min)) * height
    }));

    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "rgba(198,167,106,.3)");
    gradient.addColorStop(1, "rgba(198,167,106,0)");

    ctx.beginPath();
    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });

    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();

    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });

    ctx.strokeStyle = "#c6a76a";
    ctx.lineWidth = 2;
    ctx.stroke();

    const last = points[points.length - 1];

    ctx.beginPath();
    ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#e1c68d";
    ctx.fill();
}


function renderProductBars() {

    const container = $("#productBars");

    if (!container) return;

    container.innerHTML = "";

    const min = Math.min(...monthlyAverage);
    const max = Math.max(...monthlyAverage);

    monthlyAverage.forEach(value => {

        const bar = document.createElement("div");

        const height = 25 + ((value - min) / (max - min || 1)) * 75;

        bar.className = "window-bar";
        bar.style.height = height + "%";

        container.appendChild(bar);
    });
}


/* =====================================================
   DASHBOARD STATISTICS
   ===================================================== */

function updateStatistics() {

    const highest = Math.max(...provinces.flatMap(p => p[1]));
    const lowest = Math.min(...provinces.flatMap(p => p[1]));

    let highestMonth = "";
    let lowestMonth = "";

    provinces.forEach(([name, values]) => {

        values.forEach((value, index) => {

            if (value === highest) {
                highestMonth = months[index] + " • " + name;
            }

            if (value === lowest) {
                lowestMonth = months[index] + " • " + name;
            }
        });
    });

    $("#nationalAverage").textContent =
        formatNumber(overallAverage) + "%";

    $("#highestValue").textContent =
        formatNumber(highest) + "%";

    $("#lowestValue").textContent =
        formatNumber(lowest) + "%";

    $("#highestMonth").textContent = highestMonth;
    $("#lowestMonth").textContent = lowestMonth;

    $("#coverageValue").textContent =
        provinces.length + " Provinsi";
}


/* =====================================================
   CHART
   ===================================================== */

function drawChart() {

    const canvas = $("#nationalChart");

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width) return;

    const ratio = window.devicePixelRatio || 1;

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    const ctx = canvas.getContext("2d");

    ctx.scale(ratio, ratio);

    const width = rect.width;
    const height = rect.height;

    const padding = {
        top: 20,
        right: 20,
        bottom: 42,
        left: 43
    };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const minValue = Math.floor(Math.min(...monthlyAverage) / 5) * 5 - 5;
    const maxValue = Math.ceil(Math.max(...monthlyAverage) / 5) * 5 + 5;

    const x = index =>
        padding.left + index / (months.length - 1) * chartWidth;

    const y = value =>
        padding.top +
        chartHeight -
        ((value - minValue) / (maxValue - minValue)) * chartHeight;


    /* GRID */

    ctx.font = "10px monospace";
    ctx.textAlign = "right";

    for (let i = 0; i <= 4; i++) {

        const value = minValue +
            (maxValue - minValue) * i / 4;

        const position = y(value);

        ctx.beginPath();
        ctx.moveTo(padding.left, position);
        ctx.lineTo(width - padding.right, position);

        ctx.strokeStyle = "rgba(255,255,255,.07)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "#a0aaa9";
        ctx.fillText(value.toFixed(0), padding.left - 10, position + 3);
    }


    /* MONTH LABELS */

    ctx.textAlign = "center";
    ctx.fillStyle = "#a0aaa9";
    ctx.font = "9px monospace";

    months.forEach((month, index) => {

        ctx.fillText(
            month.slice(0, 3),
            x(index),
            height - 13
        );
    });


    /* AREA */

    const points = monthlyAverage.map((value, index) => ({
        x: x(index),
        y: y(value)
    }));

    const gradient = ctx.createLinearGradient(
        0,
        padding.top,
        0,
        height - padding.bottom
    );

    gradient.addColorStop(0, "rgba(198,167,106,.24)");
    gradient.addColorStop(1, "rgba(198,167,106,0)");

    ctx.beginPath();

    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });

    ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
    ctx.lineTo(points[0].x, height - padding.bottom);
    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.fill();


    /* LINE */

    ctx.beginPath();

    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });

    ctx.strokeStyle = "#c6a76a";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();


    /* POINTS */

    points.forEach((point, index) => {

        ctx.beginPath();
        ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);

        ctx.fillStyle = "#e1c68d";
        ctx.fill();

        ctx.strokeStyle = "#111e2b";
        ctx.lineWidth = 2;
        ctx.stroke();
    });


    updateChartStatistics();
}


function updateChartStatistics() {

    const highest = Math.max(...monthlyAverage);
    const lowest = Math.min(...monthlyAverage);

    const highestIndex = monthlyAverage.indexOf(highest);
    const lowestIndex = monthlyAverage.indexOf(lowest);

    $("#chartStatistics").innerHTML = `
        <div>
            <span>RATA-RATA TERTINGGI</span>
            <strong>${formatNumber(highest)}%</strong>
        </div>

        <div>
            <span>RATA-RATA TERENDAH</span>
            <strong>${formatNumber(lowest)}%</strong>
        </div>

        <div>
            <span>RENTANG</span>
            <strong>${formatNumber(highest - lowest)} POIN</strong>
        </div>
    `;

    $("#chartInsight").textContent =
        `Rata-rata bulanan tertinggi tercatat pada ${months[highestIndex]}, ` +
        `sedangkan rata-rata terendah tercatat pada ${months[lowestIndex]}.`;
}


/* =====================================================
   TOP 10 RANKING
   ===================================================== */

function renderRanking() {

    const container = $("#topRanking");

    const ranking = [...processed]
        .sort((a, b) => b.average - a.average)
        .slice(0, 10);

    container.innerHTML = ranking.map((item, index) => `

        <div class="ranking-item">

            <span class="ranking-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <span class="ranking-name">
                ${item.name}
            </span>

            <strong class="ranking-value">
                ${formatNumber(item.average)}%
            </strong>

        </div>

    `).join("");
}


/* =====================================================
   DATA EXPLORER
   ===================================================== */

let currentMode = "raw";

function loadMonths() {

    const select = $("#monthFilter");

    months.forEach((month, index) => {

        const option = document.createElement("option");

        option.value = index;
        option.textContent = month;

        select.appendChild(option);
    });
}


function renderTable() {

    const query = $("#searchInput").value.toLowerCase().trim();
    const selectedMonth = $("#monthFilter").value;

    const head = $("#tableHead");
    const body = $("#tableBody");

    const filtered = processed.filter(item =>
        item.name.toLowerCase().includes(query)
    );

    if (currentMode === "raw") {

        const visibleMonths = selectedMonth === "all"
            ? months.map((month, index) => ({ month, index }))
            : [{
                month: months[Number(selectedMonth)],
                index: Number(selectedMonth)
            }];

        head.innerHTML = `
            <tr>
                <th>PROVINSI</th>
                ${visibleMonths.map(item =>
                    `<th>${item.month.toUpperCase()}</th>`
                ).join("")}
            </tr>
        `;

        body.innerHTML = filtered.map(item => {

            const values = visibleMonths.map(month =>
                `<td>${formatNumber(item.values[month.index])}%</td>`
            ).join("");

            return `
                <tr>
                    <td>${item.name}</td>
                    ${values}
                </tr>
            `;

        }).join("");

        $("#tableTitle").textContent = "DATA MENTAH TPK";

    } else {

        head.innerHTML = `
            <tr>
                <th>PROVINSI</th>
                <th>RATA-RATA</th>
                <th>MINIMUM</th>
                <th>MAKSIMUM</th>
                <th>STD. DEVIASI (PP)</th>
            </tr>
        `;

        body.innerHTML = filtered.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${formatNumber(item.average)}%</td>
                <td>${formatNumber(item.min)}%</td>
                <td>${formatNumber(item.max)}%</td>
                <td>${formatNumber(item.sd)}</td>
            </tr>
        `).join("");

        $("#tableTitle").textContent = "DATA OLAHAN STATISTIK";
    }

    $("#rowCount").textContent = filtered.length + " provinsi";
    $("#totalRows").textContent = filtered.length;
}


function changeMode(mode) {

    currentMode = mode;

    $$(".data-tab").forEach(tab => {
        tab.classList.toggle(
            "active",
            tab.dataset.mode === mode
        );
    });

    $("#monthFilter").disabled = mode === "processed";

    renderTable();
}


function resetFilter() {

    $("#searchInput").value = "";
    $("#monthFilter").value = "all";

    renderTable();
}


/* =====================================================
   CSV EXPORT
   ===================================================== */

function exportCSV() {

    const query = $("#searchInput").value.toLowerCase().trim();
    const selectedMonth = $("#monthFilter").value;

    const filtered = processed.filter(item =>
        item.name.toLowerCase().includes(query)
    );

    let rows = [];

    if (currentMode === "raw") {

        const visibleMonths = selectedMonth === "all"
            ? months.map((month, index) => ({ month, index }))
            : [{
                month: months[Number(selectedMonth)],
                index: Number(selectedMonth)
            }];

        rows.push([
            "Provinsi",
            ...visibleMonths.map(item => item.month)
        ]);

        filtered.forEach(item => {

            rows.push([
                item.name,
                ...visibleMonths.map(month =>
                    item.values[month.index].toFixed(2)
                )
            ]);
        });

    } else {

        rows.push([
            "Provinsi",
            "Rata-rata",
            "Minimum",
            "Maksimum",
            "Standar Deviasi (poin persentase)"
        ]);

        filtered.forEach(item => {

            rows.push([
                item.name,
                item.average.toFixed(2),
                item.min.toFixed(2),
                item.max.toFixed(2),
                item.sd.toFixed(2)
            ]);
        });
    }

    const csv = rows.map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(";")
    ).join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = currentMode === "raw"
        ? "data-mentah-tpk.csv"
        : "data-olahan-tpk.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}


/* =====================================================
   MOBILE NAVIGATION
   ===================================================== */

function initializeMenu() {

    const button = $("#menuToggle");
    const menu = $("#navMenu");

    button.addEventListener("click", () => {

        menu.classList.toggle("show");

        button.setAttribute(
            "aria-expanded",
            menu.classList.contains("show")
        );
    });

    $$("#navMenu a").forEach(link => {

        link.addEventListener("click", () => {
            menu.classList.remove("show");
            button.setAttribute("aria-expanded", "false");
        });
    });
}


/* =====================================================
   SCROLL REVEAL
   ===================================================== */

function initializeReveal() {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.12
    });

    $$(".reveal").forEach(element => observer.observe(element));
}


/* =====================================================
   ACTIVE NAVIGATION
   ===================================================== */

function initializeActiveNavigation() {

    const sections = $$("main section[id]");
    const links = $$("#navMenu a");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            links.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => observer.observe(section));
}


/* =====================================================
   SPOTLIGHT EFFECT
   ===================================================== */

function initializeSpotlight() {

    const cards = $$(".spotlight");

    cards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", x + "px");
            card.style.setProperty("--mouse-y", y + "px");
        });
    });
}


/* =====================================================
   CURSOR GLOW
   ===================================================== */

function initializeCursorGlow() {

    const glow = $("#cursorGlow");

    if (!glow || !window.matchMedia("(pointer:fine)").matches) {
        if (glow) glow.style.display = "none";
        return;
    }

    window.addEventListener("pointermove", event => {

        glow.style.left = event.clientX + "px";
        glow.style.top = event.clientY + "px";

    }, { passive: true });
}


/* =====================================================
   EVENT HANDLERS
   ===================================================== */

function initializeEvents() {

    $$(".data-tab").forEach(tab => {

        tab.addEventListener("click", () => {
            changeMode(tab.dataset.mode);
        });
    });

    $("#searchInput").addEventListener("input", renderTable);

    $("#monthFilter").addEventListener("change", renderTable);

    $("#resetBtn").addEventListener("click", resetFilter);

    $("#exportBtn").addEventListener("click", exportCSV);

}


/* =====================================================
   INITIALIZATION
   ===================================================== */

function initializeApp() {

    updateHero();
    updateStatistics();

    drawChart();
    renderRanking();

    loadMonths();
    renderTable();

    initializeMenu();
    initializeReveal();
    initializeActiveNavigation();
    initializeSpotlight();
    initializeCursorGlow();
    initializeEvents();

    window.addEventListener("resize", () => {
        drawChart();
        drawSparkline();
    });

    const loader = $("#loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hidden");
        }, 450);
    });
}


document.addEventListener("DOMContentLoaded", initializeApp);