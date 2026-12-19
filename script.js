/* =====================================================
   CAKRAWALA DATA NUSANTARA
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   1. DATASET
===================================================== */

const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober"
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
   2. HELPER FUNCTIONS
===================================================== */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);


function average(values) {

    if (!values.length) return 0;

    return values.reduce((sum, value) => sum + value, 0)
        / values.length;

}


function standardDeviation(values) {

    if (!values.length) return 0;

    const mean = average(values);

    const variance = average(
        values.map(value => Math.pow(value - mean, 2))
    );

    return Math.sqrt(variance);

}


function formatNumber(value) {

    return Number(value).toFixed(2);

}


function getProcessedData() {

    return provinces.map(([name, values]) => {

        return {

            name,

            average: average(values),

            minimum: Math.min(...values),

            maximum: Math.max(...values),

            deviation: standardDeviation(values)

        };

    });

}


function getMonthlyAverage() {

    return months.map((month, index) => {

        return average(
            provinces.map(province => province[1][index])
        );

    });

}


function getOverallAverage() {

    return average(
        provinces.flatMap(province => province[1])
    );

}


/* =====================================================
   3. NAVIGATION SYSTEM
===================================================== */

function showPage(pageName) {

    const target = document.getElementById("page-" + pageName);

    if (!target) return;

    $$(".page").forEach(page => {

        page.classList.remove("active");

    });

    target.classList.add("active");

    $$(".nav-link").forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );

    });

    $("#navMenu")?.classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageName === "dashboard") {

        requestAnimationFrame(() => {
            initializeDashboard();
        });

    }

    if (pageName === "eksplorasi") {

        renderTable();

    }

    setTimeout(initializeReveal, 100);

}


function navigateTo(pageName) {

    if (!pageName) return;

    if (location.hash !== "#" + pageName) {

        location.hash = pageName;

    } else {

        showPage(pageName);

    }

}


function initializeNavigation() {

    $$(".nav-link, .brand, [data-go], .footer-links button")
        .forEach(element => {

            element.addEventListener("click", event => {

                event.preventDefault();

                const pageName =
                    element.dataset.page ||
                    element.dataset.go;

                navigateTo(pageName);

            });

        });


    window.addEventListener("hashchange", () => {

        const pageName = location.hash.replace("#", "");

        const validPages = [
            "beranda",
            "perusahaan",
            "layanan",
            "produk",
            "dashboard",
            "eksplorasi"
        ];

        showPage(
            validPages.includes(pageName)
                ? pageName
                : "beranda"
        );

    });


    const initialPage = location.hash.replace("#", "");

    showPage(initialPage || "beranda");

}


/* =====================================================
   4. MOBILE MENU
===================================================== */

function initializeMenu() {

    const toggle = $("#menuToggle");

    const menu = $("#navMenu");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {

        menu.classList.toggle("open");

    });

}


/* =====================================================
   5. CURSOR SPOTLIGHT
===================================================== */

function initializeCursorGlow() {

    const glow = $("#cursorGlow");

    if (!glow) return;

    if (window.matchMedia("(pointer: coarse)").matches) {

        glow.style.display = "none";

        return;

    }

    document.addEventListener("mousemove", event => {

        glow.style.left = event.clientX + "px";

        glow.style.top = event.clientY + "px";

    });

}


/* =====================================================
   6. REVEAL ANIMATION
===================================================== */

let revealObserver;


function initializeReveal() {

    const elements = $$(".page.active .reveal");

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;

    }

    if (revealObserver) {
        revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12

    });


    elements.forEach(element => {

        element.classList.remove("visible");

        revealObserver.observe(element);

    });

}


/* =====================================================
   7. DASHBOARD STATISTICS
===================================================== */

function initializeDashboard() {

    const monthly = getMonthlyAverage();

    const overall = getOverallAverage();

    const highest = Math.max(...monthly);

    const lowest = Math.min(...monthly);

    const highestIndex = monthly.indexOf(highest);

    const lowestIndex = monthly.indexOf(lowest);


    $("#nationalAverage").textContent =
        formatNumber(overall) + "%";


    $("#highestValue").textContent =
        formatNumber(highest) + "%";


    $("#highestMonth").textContent =
        months[highestIndex];


    $("#lowestValue").textContent =
        formatNumber(lowest) + "%";


    $("#lowestMonth").textContent =
        months[lowestIndex];


    $("#coverageValue").textContent =
        provinces.length;


    renderChart(monthly);

    renderChartStatistics(monthly);

    renderRanking();

}


/* =====================================================
   8. CHART STATISTICS
===================================================== */

function renderChartStatistics(monthly) {

    const highest = Math.max(...monthly);

    const lowest = Math.min(...monthly);

    const highestMonth = months[monthly.indexOf(highest)];

    const lowestMonth = months[monthly.indexOf(lowest)];


    $("#chartStatistics").innerHTML = `

        <div>
            <strong>${formatNumber(average(monthly))}%</strong>
            <br>
            Rata-rata bulanan
        </div>

        <div>
            <strong>${formatNumber(highest)}%</strong>
            <br>
            Tertinggi: ${highestMonth}
        </div>

        <div>
            <strong>${formatNumber(lowest)}%</strong>
            <br>
            Terendah: ${lowestMonth}
        </div>

    `;


    $("#chartInsight").innerHTML = `

        <strong>Ringkasan:</strong>

        Rata-rata bulanan tertinggi tercatat pada
        ${highestMonth}, sedangkan rata-rata bulanan
        terendah tercatat pada ${lowestMonth}.
        Nilai tersebut merupakan rata-rata sederhana
        dari 38 provinsi.

    `;

}


/* =====================================================
   9. CUSTOM CANVAS CHART
===================================================== */

function renderChart(data) {

    const canvas = $("#nationalChart");

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const ratio = Math.max(1, window.devicePixelRatio || 1);

    const width = rect.width;

    const height = rect.height;

    canvas.width = width * ratio;

    canvas.height = height * ratio;

    const ctx = canvas.getContext("2d");

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    ctx.clearRect(0, 0, width, height);


    const padding = {
        top: 35,
        right: 20,
        bottom: 50,
        left: 48
    };


    const chartWidth =
        width - padding.left - padding.right;

    const chartHeight =
        height - padding.top - padding.bottom;


    const minValue = 0;

    const maxValue = 80;


    function getX(index) {

        return padding.left +
            (index / (data.length - 1)) * chartWidth;

    }


    function getY(value) {

        return padding.top +
            chartHeight -
            ((value - minValue) / (maxValue - minValue))
            * chartHeight;

    }


    ctx.font = "10px Arial";

    ctx.textAlign = "right";


    for (let value = 0; value <= 80; value += 20) {

        const y = getY(value);

        ctx.beginPath();

        ctx.strokeStyle = "rgba(255,255,255,.09)";

        ctx.moveTo(padding.left, y);

        ctx.lineTo(width - padding.right, y);

        ctx.stroke();

        ctx.fillStyle = "#a0aaa9";

        ctx.fillText(
            value + "%",
            padding.left - 10,
            y + 4
        );

    }


    const gradient = ctx.createLinearGradient(
        0,
        padding.top,
        0,
        height
    );

    gradient.addColorStop(0, "rgba(198,167,106,.3)");

    gradient.addColorStop(1, "rgba(198,167,106,0)");


    ctx.beginPath();

    data.forEach((value, index) => {

        const x = getX(index);

        const y = getY(value);

        if (index === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    });


    ctx.lineTo(getX(data.length - 1), getY(0));

    ctx.lineTo(getX(0), getY(0));

    ctx.closePath();

    ctx.fillStyle = gradient;

    ctx.fill();


    ctx.beginPath();

    data.forEach((value, index) => {

        const x = getX(index);

        const y = getY(value);

        if (index === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    });


    ctx.strokeStyle = "#c6a76a";

    ctx.lineWidth = 3;

    ctx.lineJoin = "round";

    ctx.stroke();


    data.forEach((value, index) => {

        const x = getX(index);

        const y = getY(value);

        ctx.beginPath();

        ctx.arc(x, y, 4, 0, Math.PI * 2);

        ctx.fillStyle = "#e1c68d";

        ctx.fill();

        ctx.fillStyle = "#a0aaa9";

        ctx.textAlign = "center";

        ctx.font = "10px Arial";

        ctx.fillText(
            months[index].substring(0, 3),
            x,
            height - 15
        );

    });

}


/* =====================================================
   10. TOP 10 RANKING
===================================================== */

function renderRanking() {

    const container = $("#topRanking");

    if (!container) return;

    const sorted = getProcessedData()

        .sort((a, b) => b.average - a.average)

        .slice(0, 10);


    const maxValue = Math.max(
        ...sorted.map(item => item.average)
    );


    container.innerHTML = sorted.map((item, index) => {

        const width = (item.average / maxValue) * 100;

        return `

            <div class="ranking-item">

                <div class="ranking-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div>

                    <div class="ranking-name">
                        ${item.name}
                    </div>

                    <div class="ranking-track">
                        <span style="width:${width}%"></span>
                    </div>

                </div>

                <div class="ranking-value">
                    ${formatNumber(item.average)}%
                </div>

            </div>

        `;

    }).join("");

}


/* =====================================================
   11. EXPLORATION TABLE
===================================================== */

let currentMode = "raw";


function loadMonths() {

    const select = $("#monthFilter");

    if (!select) return;

    select.innerHTML = `
        <option value="">Semua Bulan</option>
    `;

    months.forEach((month, index) => {

        const option = document.createElement("option");

        option.value = index;

        option.textContent = month;

        select.appendChild(option);

    });

}


function renderTable() {

    const head = $("#tableHead");

    const body = $("#tableBody");

    if (!head || !body) return;


    const search = (
        $("#searchInput")?.value || ""
    ).toLowerCase().trim();


    const monthValue = $("#monthFilter")?.value ?? "";


    let filtered = provinces.filter(province => {

        return province[0].toLowerCase().includes(search);

    });


    if (currentMode === "raw") {

        head.innerHTML = `

            <tr>
                <th>Provinsi</th>
                ${months.map(month => `<th>${month}</th>`).join("")}
                <th>Rata-rata</th>
            </tr>

        `;


        if (monthValue !== "") {

            const monthIndex = Number(monthValue);

            body.innerHTML = filtered.map(([name, values]) => {

                return `

                    <tr>
                        <td>${name}</td>
                        <td>${formatNumber(values[monthIndex])}%</td>
                        <td>${formatNumber(average(values))}%</td>
                    </tr>

                `;

            }).join("");

            $("#tableTitle").textContent =
                "Data TPK Bulan " + months[monthIndex];

        } else {

            body.innerHTML = filtered.map(([name, values]) => {

                return `

                    <tr>

                        <td>${name}</td>

                        ${values.map(value => `
                            <td>${formatNumber(value)}%</td>
                        `).join("")}

                        <td>
                            <strong>
                                ${formatNumber(average(values))}%
                            </strong>
                        </td>

                    </tr>

                `;

            }).join("");

            $("#tableTitle").textContent =
                "Data Mentah TPK Hotel Berbintang";

        }

    } else {

        head.innerHTML = `

            <tr>
                <th>Provinsi</th>
                <th>Rata-rata</th>
                <th>Minimum</th>
                <th>Maksimum</th>
                <th>Standar Deviasi</th>
            </tr>

        `;


        const processed = getProcessedData().filter(item => {

            return item.name.toLowerCase().includes(search);

        });


        body.innerHTML = processed.map(item => {

            return `

                <tr>

                    <td>${item.name}</td>

                    <td>${formatNumber(item.average)}%</td>

                    <td>${formatNumber(item.minimum)}%</td>

                    <td>${formatNumber(item.maximum)}%</td>

                    <td>${formatNumber(item.deviation)}</td>

                </tr>

            `;

        }).join("");


        $("#tableTitle").textContent =
            "Data Olahan Statistik Per Provinsi";

    }


    $("#rowCount").textContent = filtered.length;

    $("#totalRows").textContent = provinces.length;

}


/* =====================================================
   12. CHANGE DATA MODE
===================================================== */

function changeMode(mode) {

    currentMode = mode;

    $$("[data-mode]").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.mode === mode
        );

    });


    const monthFilter = $("#monthFilter");

    if (monthFilter) {

        monthFilter.disabled = mode === "processed";

        if (mode === "processed") {
            monthFilter.value = "";
        }

    }

    renderTable();

}


/* =====================================================
   13. RESET FILTER
===================================================== */

function resetFilter() {

    if ($("#searchInput")) {
        $("#searchInput").value = "";
    }

    if ($("#monthFilter")) {
        $("#monthFilter").value = "";
    }

    changeMode("raw");

}


/* =====================================================
   14. CSV EXPORT
===================================================== */

function exportCSV() {

    const search = (
        $("#searchInput")?.value || ""
    ).toLowerCase().trim();


    const monthValue = $("#monthFilter")?.value ?? "";


    const filtered = provinces.filter(([name]) => {

        return name.toLowerCase().includes(search);

    });


    let rows = [];


    if (currentMode === "raw") {

        if (monthValue !== "") {

            const monthIndex = Number(monthValue);

            rows.push([
                "Provinsi",
                months[monthIndex],
                "Rata-rata"
            ]);

            filtered.forEach(([name, values]) => {

                rows.push([
                    name,
                    formatNumber(values[monthIndex]),
                    formatNumber(average(values))
                ]);

            });

        } else {

            rows.push([
                "Provinsi",
                ...months,
                "Rata-rata"
            ]);

            filtered.forEach(([name, values]) => {

                rows.push([
                    name,
                    ...values.map(formatNumber),
                    formatNumber(average(values))
                ]);

            });

        }

    } else {

        rows.push([
            "Provinsi",
            "Rata-rata",
            "Minimum",
            "Maksimum",
            "Standar Deviasi"
        ]);

        getProcessedData()

            .filter(item => item.name.toLowerCase().includes(search))

            .forEach(item => {

                rows.push([
                    item.name,
                    formatNumber(item.average),
                    formatNumber(item.minimum),
                    formatNumber(item.maximum),
                    formatNumber(item.deviation)
                ]);

            });

    }


    const csv = rows.map(row => {

        return row.map(value => {

            return `"${String(value).replace(/"/g, '""')}"`;

        }).join(",");

    }).join("\r\n");


    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        currentMode === "raw"
            ? "data-mentah-tpk-2026.csv"
            : "data-olahan-tpk-2026.csv";


    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showToast("Data berhasil diekspor ke CSV.");

}


/* =====================================================
   15. TOAST NOTIFICATION
===================================================== */

let toastTimer;


function showToast(message) {

    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =====================================================
   16. EVENT LISTENERS
===================================================== */

function initializeEvents() {

    $("#searchInput")?.addEventListener(
        "input",
        renderTable
    );


    $("#monthFilter")?.addEventListener(
        "change",
        renderTable
    );


    $("#resetBtn")?.addEventListener(
        "click",
        resetFilter
    );


    $("#exportBtn")?.addEventListener(
        "click",
        exportCSV
    );


    $$("[data-mode]").forEach(button => {

        button.addEventListener("click", () => {

            changeMode(button.dataset.mode);

        });

    });


    window.addEventListener("resize", () => {

        if ($("#page-dashboard")?.classList.contains("active")) {

            renderChart(getMonthlyAverage());

        }

    });

}


/* =====================================================
   17. INITIALIZATION
===================================================== */

function initializeApp() {

    initializeMenu();

    initializeNavigation();

    initializeCursorGlow();

    initializeEvents();

    loadMonths();

    renderTable();


    window.addEventListener("load", () => {

        setTimeout(() => {

            $("#loader")?.classList.add("hidden");

        }, 500);

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);
