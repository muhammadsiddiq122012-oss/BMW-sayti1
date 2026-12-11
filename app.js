
const cars = [
  {
    name: "BMW M5 Competition",
    price: 110000,
    image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=85",
    description: "Kuchli motor va sport dizayn."
  },
  {
    name: "BMW M4 Competition",
    price: 82000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85",
    description: "Sport uslubi va yuqori tezlik."
  },
  {
    name: "BMW X5",
    price: 78000,
    image: "https://images.unsplash.com/photo-1607853554439-0069ec0f29b6?auto=format&fit=crop&w=900&q=85",
    description: "Oilaviy va qulay premium SUV."
  },
  {
    name: "BMW X6",
    price: 90000,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
    description: "Zamonaviy va hashamatli dizayn."
  },
  {
    name: "BMW X7",
    price: 105000,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=85",
    description: "Katta va qulay premium avtomobil."
  },
  {
    name: "BMW M3",
    price: 76000,
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=85",
    description: "Sport xarakteri va kuchli dizayn."
  },
  {
    name: "BMW i7",
    price: 120000,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85",
    description: "Zamonaviy elektr premium sedan."
  },
  {
    name: "BMW 7 Series",
    price: 115000,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    description: "Hashamatli va yuqori darajadagi qulaylik."
  },
  {
    name: "BMW Z4",
    price: 65000,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    description: "Sport va ochiq tomli avtomobil."
  }
];

// Tarjimalar
const translations = {
  uz: {
    home: "Bosh sahifa",
    cars: "Avtomobillar",
    bonus: "Bonuslar",
    contact: "Aloqa",
    heroText: "Tezlik, qulaylik va mukammal dizayn bir joyda.",
    explore: "Avtomobillarni ko‘rish →",
    featuredTitle: "Eng zo‘r BMW avtomobillari",
    carsTitle: "BMW avtomobillari",
    carsText: "O‘zingizga yoqqan avtomobilni tanlang.",
    bonusTitle: "BMW xarid qiling va sovg‘alarga ega bo‘ling!",
    bonusText: "Har bir avtomobil xaridida sizga maxsus bonuslar:",
    getBonus: "Avtomobil tanlash",
    quality: "Premium sifat",
    service: "Mijozlarga xizmat",
    style: "Mukammal uslub",
    contactTitle: "Biz bilan bog‘laning",
    contactText: "Savollaringiz bo‘lsa, bizga xabar yuboring.",
    send: "Xabar yuborish",
    confirm: "Buyurtma berish",
    buy: "Sotib olish",
    name: "Ismingiz",
    email: "Email manzilingiz",
    message: "Xabaringiz...",
    phone: "Telefon raqamingiz",
    description: "Premium avtomobil",
    success: "Buyurtmangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
    contactSuccess: "Xabaringiz qabul qilindi!",
    currency: "$"
  },

  ru: {
    home: "Главная",
    cars: "Автомобили",
    bonus: "Бонусы",
    contact: "Контакты",
    heroText: "Скорость, комфорт и идеальный дизайн в одном месте.",
    explore: "Посмотреть автомобили →",
    featuredTitle: "Лучшие автомобили BMW",
    carsTitle: "Автомобили BMW",
    carsText: "Выберите автомобиль по своему вкусу.",
    bonusTitle: "Купите BMW и получите подарки!",
    bonusText: "Специальные бонусы при покупке автомобиля:",
    getBonus: "Выбрать автомобиль",
    quality: "Премиальное качество",
    service: "Сервис 24/7",
    style: "Идеальный стиль",
    contactTitle: "Свяжитесь с нами",
    contactText: "Отправьте нам сообщение.",
    send: "Отправить сообщение",
    confirm: "Оформить заказ",
    buy: "Купить",
    name: "Ваше имя",
    email: "Ваш Email",
    message: "Ваше сообщение...",
    phone: "Ваш телефон",
    description: "Премиальный автомобиль",
    success: "Заявка принята! Мы скоро с вами свяжемся.",
    contactSuccess: "Ваше сообщение принято!",
    currency: "$"
  },

  en: {
    home: "Home",
    cars: "Cars",
    bonus: "Bonuses",
    contact: "Contact",
    heroText: "Speed, comfort and perfect design in one place.",
    explore: "Explore cars →",
    featuredTitle: "The best BMW cars",
    carsTitle: "BMW Collection",
    carsText: "Choose your favorite car.",
    bonusTitle: "Buy a BMW and get gifts!",
    bonusText: "Special bonuses with every car purchase:",
    getBonus: "Choose a car",
    quality: "Premium quality",
    service: "Customer service",
    style: "Perfect style",
    contactTitle: "Contact us",
    contactText: "Send us a message if you have questions.",
    send: "Send message",
    confirm: "Place an order",
    buy: "Buy now",
    name: "Your name",
    email: "Your email",
    message: "Your message...",
    phone: "Your phone number",
    description: "Premium automobile",
    success: "Your order has been received!",
    contactSuccess: "Your message has been received!",
    currency: "$"
  }
};

let currentLanguage = "uz";

// Avtomobillarni chiqarish
function renderCars() {
  const grid = document.getElementById("carGrid");
  const t = translations[currentLanguage];

  grid.innerHTML = cars.map((car, index) => `
    <article class="car-card">
      <img src="${car.image}" alt="${car.name}" loading="lazy">
      <div class="car-info">
        <h3>${car.name}</h3>
        <p>${car.description}</p>
        <span class="price">${t.currency}${car.price.toLocaleString("en-US")}</span>
        <button class="buy-btn" onclick="openBuyModal(${index})">
          ${t.buy} →
        </button>
      </div>
    </article>
  `).join("");
}

renderCars();

// Tun-kun rejimi
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");
  themeBtn.textContent = isLight ? "🌙" : "☀️";

  localStorage.setItem("bmwTheme", isLight ? "light" : "dark");
});

if (localStorage.getItem("bmwTheme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "🌙";
}

// Tilni almashtirish
const languageSelect = document.getElementById("language");

languageSelect.addEventListener("change", (e) => {
  currentLanguage = e.target.value;
  translatePage();
});

function translatePage() {
  const t = translations[currentLanguage];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });

  document.getElementById("contactName").placeholder = t.name;
  document.getElementById("contactEmail").placeholder = t.email;
  document.getElementById("contactMessage").placeholder = t.message;
  document.getElementById("buyerName").placeholder = t.name;
  document.getElementById("buyerPhone").placeholder = t.phone;

  renderCars();
}

// Carousel
const track = document.getElementById("carouselTrack");
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots");

let slideIndex = 0;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;

  track.style.transform = `translateX(-${slideIndex * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === slideIndex);
  });
}

document.getElementById("next").addEventListener("click", () => {
  showSlide(slideIndex + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  showSlide(slideIndex - 1);
});

showSlide(0);

// Avtomatik carousel
let carouselTimer = setInterval(() => {
  showSlide(slideIndex + 1);
}, 5000);

// Sotib olish oynasi
const modal = document.getElementById("buyModal");
let selectedCar = null;

function openBuyModal(index) {
  selectedCar = cars[index];

  document.getElementById("modalCarName").textContent = selectedCar.name;

  document.getElementById("modalCarPrice").textContent =
    "$" + selectedCar.price.toLocaleString("en-US");

  document.getElementById("buyStatus").textContent = "";
  modal.classList.add("show");
}

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

// Buyurtma formasini ishlatish
document.getElementById("buyForm").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!selectedCar) return;

  const name = document.getElementById("buyerName").value.trim();
  const phone = document.getElementById("buyerPhone").value.trim();

  if (!name || !phone) return;

  const t = translations[currentLanguage];

  document.getElementById("buyStatus").textContent =
    t.success + " 🎁";

  console.log("Yangi demo buyurtma:", {
    car: selectedCar.name,
    price: selectedCar.price,
    customer: name,
    phone: phone,
    bonus: ["BMW breloki", "Premium gilamchalar"]
  });

  document.getElementById("buyForm").reset();
});

// Murojaat formasi
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !email || !message) return;

  document.getElementById("contactStatus").textContent =
    translations[currentLanguage].contactSuccess;

  console.log("Yangi demo murojaat:", { name, email, message });

  e.target.reset();
});

// Telefon menyusi
document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector("nav").classList.remove("open");
  });
});
