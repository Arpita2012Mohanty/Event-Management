// ========== DARK MODE TOGGLE ==========
const darkToggle = document.getElementById("darkToggle");
darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    darkToggle.innerHTML = document.body.classList.contains("dark")
        ? "☀️ Light mode"
        : "🌙 Dark mode";
});

// ========== EVENT DATA ==========
const events = [
    {
        name: "Summit Experience 2025",
        category: "Conference",
        date: "20 Dec 2025",
        location: "Bhubaneswar",
        img: "https://images.unsplash.com/photo-1531058020387-3be344556be6",
        description:
            "A full-day summit for industry leaders, featuring inspiring keynotes, breakout sessions, and networking lounges."
    },
    {
        name: "Tech Expo Live",
        category: "Technology",
        date: "10 Jan 2026",
        location: "Cuttack",
        img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        description:
            "Hands-on experiences with the latest tech, interactive kiosks, product demos, and live showcases."
    },
    {
        name: "Brand Launch Gala",
        category: "Corporate",
        date: "05 Feb 2026",
        location: "CUTM Campus",
        img: "https://images.unsplash.com/photo-1513151233558-d860c5398176",
        description:
            "An immersive launch night with dynamic staging, lights, and curated guest experiences."
    },
    {
        name: "Music Fusion Night",
        category: "Entertainment",
        date: "25 Feb 2026",
        location: "Bhubaneswar",
        img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
        description:
            "A vibrant live music experience combining bands, DJs, and interactive lighting design."
    },
    {
        name: "Food & Culture Fest",
        category: "Festival",
        date: "18 Mar 2026",
        location: "Cuttack",
        img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
        description:
            "A multi-day outdoor event blending cuisines, performances, and cultural showcases."
    }
];

const eventGrid = document.getElementById("eventGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// ========== RENDER EVENTS ==========
function renderEvents(list) {
    eventGrid.innerHTML = "";
    if (list.length === 0) {
        eventGrid.innerHTML = "<p style='color: var(--muted); font-size:0.9rem;'>No events found. Try a different search or filter.</p>";
        return;
    }

    list.forEach(ev => {
        const card = document.createElement("div");
        card.className = "event-card";
        card.innerHTML = `
            <img src="${ev.img}" alt="${ev.name}">
            <div class="event-content">
                <h3>${ev.name}</h3>
                <div class="event-meta">
                    <div>📍 ${ev.location}</div>
                    <div>📅 ${ev.date}</div>
                    <div>🎯 ${ev.category}</div>
                </div>
            </div>
        `;
        card.addEventListener("click", () => openEventModal(ev));
        eventGrid.appendChild(card);
    });
}

renderEvents(events);

// ========== SEARCH + FILTER LOGIC ==========
let activeCategory = "All";

function applyFilters() {
    const keyword = searchInput.value.toLowerCase();
    let filtered = events.filter(ev =>
        ev.name.toLowerCase().includes(keyword) ||
        ev.location.toLowerCase().includes(keyword)
    );

    if (activeCategory !== "All") {
        filtered = filtered.filter(ev => ev.category === activeCategory);
    }

    renderEvents(filtered);
}

searchInput.addEventListener("input", applyFilters);

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.cat;
        applyFilters();
    });
});

// ========== EVENT MODAL ==========
const modalBackdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalImg = document.getElementById("modalImg");
const modalBody = document.getElementById("modalBody");

function openEventModal(ev) {
    modalTitle.textContent = ev.name;
    modalImg.src = ev.img;
    modalBody.innerHTML = `
        <p><strong>Date:</strong> ${ev.date}</p>
        <p><strong>Location:</strong> ${ev.location}</p>
        <p><strong>Category:</strong> ${ev.category}</p>
        <br>
        <p>${ev.description}</p>
    `;
    modalBackdrop.classList.add("show");
}

function closeEventModal() {
    modalBackdrop.classList.remove("show");
}

document.getElementById("modalClose").addEventListener("click", closeEventModal);
modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeEventModal();
});

// ========== REGISTRATION FORM ==========
const regForm = document.getElementById("regForm");
const msg = document.getElementById("msg");

regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "🎉 Thanks for registering! We’ll reach out with event details shortly.";
    regForm.reset();
});

// Optional: Smooth scroll helpers for buttons (in case browser doesn't support CSS smooth)
document.querySelectorAll("[data-scroll]").forEach(el => {
    el.addEventListener("click", () => {
        const targetId = el.getAttribute("data-scroll");
        const section = document.getElementById(targetId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
    });
});
// ========== SUBSCRIPTION LOGIC ==========
const subEmail = document.getElementById("subEmail");
const subBtn = document.getElementById("subBtn");
const subMsg = document.getElementById("subMsg");

subBtn.addEventListener("click", () => {
    const email = subEmail.value.trim();

    if (email === "" || !email.includes("@") || !email.includes(".")) {
        subMsg.style.color = "red";
        subMsg.textContent = "Please enter a valid email address.";
        return;
    }

    subMsg.style.color = "green";
    subMsg.textContent = "🎉 You're subscribed! We'll keep you updated.";
    subEmail.value = "";
});
// ====== Subscription Pricing Options ======
const pricing = [
    {
        tier: "Low Price",
        price: 499,
        benefits: "General Admission • Regular Seating"
    },
    {
        tier: "Mid Price",
        price: 999,
        benefits: "Better Seating • Complimentary Drink"
    },
    {
        tier: "High Price",
        price: 1999,
        benefits: "VIP Seating • Backstage Pass • Merchandise Kit"
    }
];

const priceContainer = document.getElementById("priceOptions");
priceContainer.innerHTML = ""; // Clear old pricing

pricing.forEach(p => {
    const div = document.createElement("div");
    div.className = "price-card";

    div.innerHTML = `
        <div class="price-title">${p.tier}</div>
        <div class="price-amount">₹${p.price}</div>
        <div class="price-benefits">${p.benefits}</div>
        <button class="subscribe-btn">Subscribe</button>
    `;

    // Auto-fill registration message with selected package
    div.querySelector("button").onclick = () => {
        document.getElementById("regForm").scrollIntoView({ behavior: "smooth" });
        document.getElementById("msg").innerText =
            "Selected Package: " + p.tier + " (₹" + p.price + ")";
    };

    priceContainer.appendChild(div);
});