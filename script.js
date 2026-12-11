
const ADMIN_PASSWORD = "20141982";

const HOUSE_KEY = "uybor_houses_v2";
const FAVORITE_KEY = "uybor_favorites";
const THEME_KEY = "uybor_theme";
const LANGUAGE_KEY = "uybor_language";

const defaultHouses = [
  {
    id: 101,
    title: "Zamonaviy katta hovli",
    price: 850000000,
    address: "Toshkent, Yunusobod",
    type: "house",
    deal: "sale",
    rooms: 5,
    area: 220,
    phone: "+998901112233",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
    description: "Katta va zamonaviy hovli. Oilaviy yashash uchun qulay."
  },
  {
    id: 102,
    title: "Shinam kvartira",
    price: 4500000,
    address: "Toshkent, Chilonzor",
    type: "apartment",
    deal: "rent",
    rooms: 2,
    area: 75,
    phone: "+998901112244",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description: "Barcha qulayliklarga ega shinam kvartira."
  },
  {
    id: 103,
    title: "Katta oilaviy uy",
    price: 650000000,
    address: "Samarqand shahri",
    type: "house",
    deal: "sale",
    rooms: 4,
    area: 180,
    phone: "+998901112255",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "Yorug‘ xonalar va keng hovli."
  },
  {
    id: 104,
    title: "Premium kvartira",
    price: 6000000,
    address: "Toshkent, Mirzo Ulug‘bek",
    type: "apartment",
    deal: "rent",
    rooms: 3,
    area: 95,
    phone: "+998901112266",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    description: "Zamonaviy mebel va qulay joylashuv."
  },
  {
    id: 105,
    title: "Hashamatli kottej",
    price: 1500000000,
    address: "Toshkent, Qibray",
    type: "cottage",
    deal: "sale",
    rooms: 6,
    area: 320,
    phone: "+998901112277",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    description: "Hashamatli kottej, katta bog‘ va zamonaviy dizayn."
  },
  {
    id: 106,
    title: "Oilaviy kvartira",
    price: 3500000,
    address: "Buxoro shahri",
    type: "apartment",
    deal: "rent",
    rooms: 2,
    area: 68,
    phone: "+998901112288",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900",
    description: "Toza, shinam va qulay kvartira."
  },
  {
    id: 107,
    title: "Yangi zamonaviy uy",
    price: 720000000,
    address: "Toshkent, Sergeli",
    type: "house",
    deal: "sale",
    rooms: 4,
    area: 190,
    phone: "+998901112299",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    description: "Yangi qurilgan zamonaviy uy."
  },
  {
    id: 108,
    title: "Shinam 3 xonali uy",
    price: 5000000,
    address: "Toshkent, Olmazor",
    type: "apartment",
    deal: "rent",
    rooms: 3,
    area: 90,
    phone: "+998901112200",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
    description: "Oilaviy yashash uchun juda qulay."
  },
  {
    id: 109,
    title: "Katta hovli",
    price: 950000000,
    address: "Qashqadaryo, Qarshi",
    type: "house",
    deal: "sale",
    rooms: 5,
    area: 250,
    phone: "+998901112211",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    description: "Keng hovli va shinam xonalar."
  },
  {
    id: 110,
    title: "Zamonaviy ijaraga uy",
    price: 4000000,
    address: "Samarqand shahri",
    type: "apartment",
    deal: "rent",
    rooms: 2,
    area: 72,
    phone: "+998901112222",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "Barcha sharoitlarga ega uy."
  }
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let houses = readStorage(HOUSE_KEY, defaultHouses);
let favorites = readStorage(FAVORITE_KEY, []);
let currentFilter = "all";
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "uz";

const houseGrid = document.getElementById("houseGrid");
const housesCount = document.getElementById("housesCount");
const emptyMessage = document.getElementById("emptyMessage");

const formatPrice = price => Number(price).toLocaleString("uz-UZ") + " so‘m";

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function saveHouses() {
  saveStorage(HOUSE_KEY, houses);
}

function renderHouses() {
  const city = document.getElementById("searchCity").value.toLowerCase().trim();
  const deal = document.getElementById("searchDeal").value;
  const type = document.getElementById("searchType").value;
  const rooms = document.getElementById("searchRooms").value;
  const maxPrice = Number(document.getElementById("searchPrice").value);

  let filtered = houses.filter(home => {
    const matchesCity = !city || home.address.toLowerCase().includes(city);
    const matchesDeal = !deal || home.deal === deal;
    const matchesType = !type || home.type === type;

    const matchesRooms = !rooms ||
      (rooms === "4" ? home.rooms >= 4 : home.rooms === Number(rooms));

    const matchesPrice = !maxPrice || home.price <= maxPrice;
    const matchesFilter = currentFilter === "all" || home.deal === currentFilter;

    return matchesCity && matchesDeal && matchesType &&
      matchesRooms && matchesPrice && matchesFilter;
  });

  const sort = document.getElementById("sortHouses").value;

  if (sort === "cheap") filtered.sort((a, b) => a.price - b.price);
  if (sort === "expensive") filtered.sort((a, b) => b.price - a.price);
  if (sort === "new") filtered.sort((a, b) => b.id - a.id);

  houseGrid.innerHTML = "";

  filtered.forEach(home => {
    const isFavorite = favorites.includes(home.id);

    const card = document.createElement("article");
    card.className = "house-card";

    card.innerHTML = `
      <div class="house-image">
        <img src="${home.image}" alt="${home.title}" onerror="this.src='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900'">
        <span class="deal-badge">${home.deal === "sale" ? "Sotiladi" : "Ijaraga"}</span>
        <button class="favorite-btn ${isFavorite ? "active" : ""}" data-favorite="${home.id}">♥</button>
      </div>
      <div class="house-info">
        <h3>${escapeHTML(home.title)}</h3>
        <p class="house-address">📍 ${escapeHTML(home.address)}</p>
        <div class="house-price">${formatPrice(home.price)}</div>
        <div class="house-features">
          <span>🛏 ${home.rooms} xona</span>
          <span>📐 ${home.area} m²</span>
        </div>
        <div class="card-actions">
          <button class="details-btn" data-details="${home.id}">Batafsil</button>
          <button data-call="${home.id}">Bog‘lanish</button>
        </div>
      </div>
    `;

    houseGrid.appendChild(card);
  });

  housesCount.textContent = filtered.length;
  emptyMessage.hidden = filtered.length !== 0;

  document.getElementById("totalHouses").textContent = houses.length;
  document.getElementById("favoriteCount").textContent = favorites.length;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderDetails(id) {
  const home = houses.find(item => item.id === id);
  if (!home) return;

  document.getElementById("detailContent").innerHTML = `
    <h2>${escapeHTML(home.title)}</h2>
    <img class="detail-image" src="${home.image}" alt="${escapeHTML(home.title)}">
    <h3 class="house-price">${formatPrice(home.price)}</h3>
    <p>📍 ${escapeHTML(home.address)}</p>
    <p>🏠 ${home.rooms} xona | 📐 ${home.area} m²</p>
    <p class="detail-description">${escapeHTML(home.description)}</p>
    <p>📞 ${escapeHTML(home.phone)}</p>
    <a class="primary-btn" href="tel:${home.phone}">Qo‘ng‘iroq qilish</a>
  `;

  document.getElementById("detailModal").classList.add("show");
}

houseGrid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  const callButton = event.target.closest("[data-call]");

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);

    if (favorites.includes(id)) {
      favorites = favorites.filter(item => item !== id);
      showToast("Sevimlilardan olib tashlandi");
    } else {
      favorites.push(id);
      showToast("Sevimlilarga qo‘shildi");
    }

    saveStorage(FAVORITE_KEY, favorites);
    renderHouses();
  }

  if (detailsButton) {
    renderDetails(Number(detailsButton.dataset.details));
  }

  if (callButton) {
    const home = houses.find(item => item.id === Number(callButton.dataset.call));
    if (home) window.location.href = "tel:" + home.phone;
  }
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  renderHouses();
});

document.getElementById("sortHouses").addEventListener("change", renderHouses);

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderHouses();
  });
});

document.getElementById("resetSearch").addEventListener("click", () => {
  document.getElementById("searchForm").reset();
  currentFilter = "all";

  document.querySelectorAll(".filter-btn").forEach(item => {
    item.classList.toggle("active", item.dataset.filter === "all");
  });

  renderHouses();
});

document.getElementById("houseForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.target;
  const data = new FormData(form);

  const home = {
    id: Date.now(),
    title: data.get("title").trim(),
    price: Number(data.get("price")),
    address: data.get("address").trim(),
    phone: data.get("phone").trim(),
    type: data.get("type"),
    deal: data.get("deal"),
    rooms: Number(data.get("rooms")),
    area: Number(data.get("area")),
    image: data.get("image").trim() ||
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
    description: data.get("description").trim()
  };

  if (!home.title || !home.address || !home.phone ||
      home.price <= 0 || home.rooms <= 0 || home.area <= 0) {
    showToast("Ma'lumotlarni to‘g‘ri kiriting");
    return;
  }

  houses.unshift(home);
  saveHouses();
  form.reset();
  renderHouses();

  showToast("E'lon muvaffaqiyatli joylandi!");
  document.getElementById("houses").scrollIntoView();
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.target);
  const name = data.get("name");
  const phone = data.get("phone");
  const message = data.get("message");

  const text = `Salom!%0AIsm: ${encodeURIComponent(name)}%0ATelefon: ${encodeURIComponent(phone)}%0AXabar: ${encodeURIComponent(message)}`;

  window.open("https://t.me/share/url?url=&text=" + text, "_blank");
  event.target.reset();
  showToast("Telegram orqali xabar yuborish oynasi ochildi");
});

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem(THEME_KEY, theme);

  document.getElementById("themeBtn").textContent =
    theme === "dark" ? "☀" : "☾";
});

if (localStorage.getItem(THEME_KEY) === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀";
}

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
  });
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.close).classList.remove("show");
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.remove("show");
  });
});

document.getElementById("adminBtn").addEventListener("click", () => {
  document.getElementById("adminLoginBox").hidden = false;
  document.getElementById("adminContent").hidden = true;
  document.getElementById("adminPassword").value = "";
  document.getElementById("loginError").textContent = "";
  document.getElementById("adminModal").classList.add("show");
});

document.getElementById("adminLogin").addEventListener("submit", event => {
  event.preventDefault();

  const password = document.getElementById("adminPassword").value;

  if (password === ADMIN_PASSWORD) {
    document.getElementById("adminLoginBox").hidden = true;
    document.getElementById("adminContent").hidden = false;
    document.getElementById("loginError").textContent = "";

    renderAdmin();
    showToast("Admin panelga xush kelibsiz!");
  } else {
    document.getElementById("loginError").textContent = "Parol noto‘g‘ri!";
  }
});

function renderAdmin() {
  document.getElementById("adminTotal").textContent = houses.length;
  document.getElementById("adminSale").textContent =
    houses.filter(home => home.deal === "sale").length;
  document.getElementById("adminRent").textContent =
    houses.filter(home => home.deal === "rent").length;

  const list = document.getElementById("adminHouseList");
  list.innerHTML = "";

  houses.forEach(home => {
    const row = document.createElement("div");
    row.className = "admin-row";

    const info = document.createElement("div");
    info.innerHTML = `
      <strong>${escapeHTML(home.title)}</strong>
      <p>${escapeHTML(home.address)} — ${formatPrice(home.price)}</p>
    `;

    const actions = document.createElement("div");

    const editButton = document.createElement("button");
    editButton.textContent = "Tahrirlash";
    editButton.style.background = "#2563eb";

    editButton.addEventListener("click", () => editHouse(home.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "O‘chirish";

    deleteButton.addEventListener("click", () => deleteHouse(home.id));

    actions.append(editButton, deleteButton);
    row.append(info, actions);
    list.appendChild(row);
  });
}

function deleteHouse(id) {
  if (!confirm("Bu e'lonni o‘chirmoqchimisiz?")) return;

  houses = houses.filter(home => home.id !== id);
  favorites = favorites.filter(item => item !== id);

  saveHouses();
  saveStorage(FAVORITE_KEY, favorites);

  renderHouses();
  renderAdmin();
  showToast("E'lon o‘chirildi");
}

function editHouse(id) {
  const home = houses.find(item => item.id === id);
  if (!home) return;

  const newTitle = prompt("Uy nomini kiriting:", home.title);
  if (newTitle === null) return;

  const newPrice = prompt("Uy narxini kiriting:", home.price);
  if (newPrice === null) return;

  if (!newTitle.trim() || Number(newPrice) <= 0) {
    showToast("Ma'lumot noto‘g‘ri");
    return;
  }

  home.title = newTitle.trim();
  home.price = Number(newPrice);

  saveHouses();
  renderHouses();
  renderAdmin();
  showToast("E'lon yangilandi");
}

document.getElementById("adminLogout").addEventListener("click", () => {
  document.getElementById("adminModal").classList.remove("show");
  document.getElementById("adminLoginBox").hidden = false;
  document.getElementById("adminContent").hidden = true;
  document.getElementById("adminPassword").value = "";
});

const translations = {
  uz: {
    home: "Bosh sahifa",
    houses: "Uylar",
    about: "Biz haqimizda",
    add: "E'lon berish",
    contact: "Aloqa",
    admin: "Admin",
    heroLabel: "ISHONCHLI KO‘CHMAS MULK PLATFORMASI",
    heroTitle: "Orzuingizdagi uyni",
    heroText: "Sotish va ijaraga berish uchun eng yaxshi uylarni bir joydan toping.",
    view: "Uylarni ko‘rish",
    publish: "E'lon berish",
    houseTitle: "Eng yaxshi uylar",
    houseSubtitle: "O‘zingizga mos uyni tanlang",
    all: "Hammasi",
    sale: "Sotiladi",
    rent: "Ijaraga",
    search: "Qidirish",
    aboutTitle: "Uy topish endi yanada oson",
    contactTitle: "Biz bilan bog‘laning"
  },
  ru: {
    home: "Главная",
    houses: "Недвижимость",
    about: "О нас",
    add: "Добавить объявление",
    contact: "Контакты",
    admin: "Админ",
    heroLabel: "НАДЁЖНАЯ ПЛАТФОРМА НЕДВИЖИМОСТИ",
    heroTitle: "Найдите дом своей мечты",
    heroText: "Найдите лучшие дома для продажи и аренды в одном месте.",
    view: "Смотреть дома",
    publish: "Разместить",
    houseTitle: "Лучшие предложения",
    houseSubtitle: "Выберите подходящий дом",
    all: "Все",
    sale: "Продажа",
    rent: "Аренда",
    search: "Поиск",
    aboutTitle: "Найти дом стало проще",
    contactTitle: "Свяжитесь с нами"
  }
};

function changeLanguage() {
  const t = translations[currentLanguage];

  const navLinks = document.querySelectorAll("#navigation a");
  const navKeys = ["home", "houses", "about", "add", "contact"];

  navLinks.forEach((link, index) => {
    link.textContent = t[navKeys[index]];
  });

  document.getElementById("adminBtn").textContent = t.admin;
  document.querySelector(".hero-label").textContent = t.heroLabel;
  document.querySelector(".hero h1").textContent = t.heroTitle;
  document.querySelector(".hero-text").textContent = t.heroText;
  document.querySelector(".hero-buttons a:first-child").textContent = t.view;
  document.querySelector(".hero-buttons a:last-child").textContent = t.publish;

  document.querySelector("#houses .section-title h2").textContent = t.houseTitle;
  document.querySelector("#houses .section-title p").textContent = t.houseSubtitle;

  document.querySelector('.filter-btn[data-filter="all"]').textContent = t.all;
  document.querySelector('.filter-btn[data-filter="sale"]').textContent = t.sale;
  document.querySelector('.filter-btn[data-filter="rent"]').textContent = t.rent;

  document.querySelector("#searchForm button").textContent = t.search;
  document.querySelector("#about h2").textContent = t.aboutTitle;
  document.querySelector("#contact h2").textContent = t.contactTitle;

  document.getElementById("languageBtn").textContent =
    currentLanguage === "uz" ? "RU" : "UZ";
}

document.getElementById("languageBtn").addEventListener("click", () => {
  currentLanguage = currentLanguage === "uz" ? "ru" : "uz";
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  changeLanguage();
});

changeLanguage();
renderHouses();

