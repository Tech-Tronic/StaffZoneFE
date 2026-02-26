/* ==========================================
   GLOBAL CHART INSTANCES
========================================== */
let weeklyChartInstance = null;
let typeChartInstance = null;

/* ==========================================
   INIT
========================================== */
document.addEventListener("DOMContentLoaded", () => {
    initSystem();
    applySavedDarkMode();
    loadDashboard();
    renderRooms();
    setupNavigation();
});

/* ==========================================
   SYSTEM STORAGE
========================================== */
function initSystem() {
    if (!localStorage.getItem("hotelData")) {
        const defaultData = {
            rooms: generateRooms(),
            reservations: [],
            vault: [],
            weeklyStats: [3,5,2,8,6,9,4]
        };
        localStorage.setItem("hotelData", JSON.stringify(defaultData));
    }
}

function getData() {
    return JSON.parse(localStorage.getItem("hotelData"));
}

function saveData(data) {
    localStorage.setItem("hotelData", JSON.stringify(data));
}

/* ==========================================
   DASHBOARD
========================================== */
function loadDashboard() {
    const data = getData();

    const totalRooms = data.rooms.length;
    const reserved = data.rooms.filter(r => r.status === "reserved").length;
    const revenue = data.vault.reduce((sum, v) => sum + Number(v.amount), 0);
    const occupancy = totalRooms === 0 ? 0 : Math.round((reserved / totalRooms) * 100);

    animateNumber("kpi-rooms", totalRooms);
    animateNumber("kpi-reserved", reserved);
    animateNumber("kpi-revenue", revenue, "$");
    animateNumber("kpi-occupancy", occupancy, "%");

    renderWeeklyChart(data.weeklyStats);
    renderTypeChart(data.rooms);
    renderRooms(); // تحديث الغرف بعد أي تغيير
}

/* ==========================================
   CHARTS
========================================== */
function renderWeeklyChart(stats) {
    const ctx = document.getElementById("weeklyChart");
    if (!ctx) return;

    if (weeklyChartInstance) weeklyChartInstance.destroy();

    weeklyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["Sat","Sun","Mon","Tue","Wed","Thu","Fri"],
            datasets: [{
                label: "Reservations",
                data: stats,
                backgroundColor: "#4318ff",
                borderRadius: 8
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display:false } } }
    });
}

function renderTypeChart(rooms) {
    const ctx = document.getElementById("typeChart");
    if (!ctx) return;

    if (typeChartInstance) typeChartInstance.destroy();

    const vip = rooms.filter(r => r.type === "VIP").length;
    const standard = rooms.filter(r => r.type === "Standard").length;

    typeChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: { labels: ["VIP","Standard"], datasets: [{ data: [vip, standard], backgroundColor: ["#4318ff","#05cd99"] }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position:'bottom' } } }
    });
}

/* ==========================================
   ANIMATION COUNTER
========================================== */
function animateNumber(id, value, prefix="") {
    const el = document.getElementById(id);
    if (!el) return;

    let start = 0;
    const duration = 600;
    const increment = value / (duration / 16);

    const counter = setInterval(() => {
        start += increment;
        if (start >= value) {
            el.innerText = prefix + value;
            clearInterval(counter);
        } else {
            el.innerText = prefix + Math.floor(start);
        }
    }, 16);
}

/* ==========================================
   RESERVE ROOM + VAULT
========================================== */
function reserveRoom(roomNumber, price) {
    const data = getData();
    const room = data.rooms.find(r => r.number === roomNumber);
    if (!room) return;
    if (room.status === "reserved") { alert("Room already reserved!"); return; }

    room.status = "reserved";
    data.vault.push({ date: new Date().toLocaleDateString(), room: roomNumber, amount: Number(price) });

    saveData(data);
    loadDashboard(); // تحديث الداشبورد والغرف بعد الحجز
}

/* ==========================================
   DARK MODE
========================================== */
function toggleDark() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", document.body.classList.contains("dark-mode") ? "on" : "off");
}

function applySavedDarkMode() {
    if (localStorage.getItem("darkMode") === "on") {
        document.body.classList.add("dark-mode");
    }
}

/* ==========================================
   ROOMS GENERATOR
========================================== */
function generateRooms() {
    let rooms = [];
    for (let i = 1; i <= 20; i++) {
        rooms.push({
            number: i,
            floor: Math.ceil(i/4),
            type: i % 5 === 0 ? "VIP" : "Standard",
            status: "available"
        });
    }
    return rooms;
}

function renderRooms() {
    const container = document.getElementById("roomsGrid"); // مطابق للـ HTML
    
    if (!container) return;

    container.innerHTML = ""; // مسح القديم
    const data = getData();

    data.rooms.forEach(room => {
        const roomEl = document.createElement("div");
        roomEl.classList.add("room-card");
        roomEl.style.border = "1px solid #ccc";
        roomEl.style.borderRadius = "8px";
        roomEl.style.padding = "12px";
        roomEl.style.margin = "8px";
        roomEl.style.width = "150px";
        roomEl.style.textAlign = "center";
        roomEl.style.display = "inline-block";
        roomEl.style.verticalAlign = "top";
        roomEl.style.background = room.status === "available" 
                                 ? "#05cd9933" 
                                 : "#ff4d4d33";

        // مثال وصف وسعر لكل نوع غرفة
        const price = room.type === "VIP" ? 200 : 100;
        const description = room.type === "VIP" 
                            ? "Spacious room with sea view" 
                            : "Comfortable standard room";

        roomEl.innerHTML = `
            <h3>Room ${room.number}</h3>
            <p><strong>${room.type}</strong></p>
            <p>${description}</p>
            <p>Price: $${price}</p>
            <p>Status: <span style="color:${room.status === 'available' ? 'green':'red'}">${room.status.toUpperCase()}</span></p>
            <button ${room.status === "reserved" ? "disabled" : ""} 
                    style="padding:6px 10px; cursor:${room.status === 'available' ? 'pointer':'not-allowed'};"
                    onclick="reserveRoom(${room.number}, ${price})">
                    ${room.status === "available" ? "Reserve" : "Reserved"}
            </button>
        `;

        container.appendChild(roomEl);
    });
}

/* ==========================================
   PAGE NAVIGATION
========================================== */
function setupNavigation() {
    const navLinks = document.querySelectorAll(".nav-link[data-page]");
    const pages = document.querySelectorAll(".page");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute("data-page");

            pages.forEach(page => page.style.display = "none");
            const targetEl = document.getElementById(targetPage + "-page");
            if (targetEl) targetEl.style.display = "block";

            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });
}
