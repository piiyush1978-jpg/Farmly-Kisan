
/* FARMly KISAN - Main Application */

const features = [
  ["🌾", "Crop Information", "crops.html", "200+ फसलों की जानकारी"],
  ["🌦️", "Live Weather", "weather.html", "मौसम और पूर्वानुमान"],
  ["🏪", "Mandi Rates", "market.html", "मंडी भाव की जानकारी"],
  ["🤖", "P FARMY AI Doctor", "pfarmy.html", "फसल की बीमारी पहचानें"],
  ["🧪", "Soil Health", "soil-health.html", "मिट्टी की जानकारी"],
  ["💧", "Smart Irrigation", "irrigation.html", "सिंचाई प्रबंधन"],
  ["🌱", "Fertilizer Guide", "fertilizer.html", "खाद की जानकारी"],
  ["🚜", "Farm Machinery", "machinery.html", "कृषि उपकरण"],
  ["🌿", "Quality Seeds", "seeds.html", "बीज की जानकारी"],
  ["💰", "Farm Expenses", "expenses.html", "खेती का खर्च"],
  ["📈", "Profit Calculator", "profit.html", "लाभ और नुकसान"],
  ["🏛️", "Government Schemes", "schemes.html", "सरकारी योजनाएँ"],
  ["🛡️", "Crop Insurance", "insurance.html", "फसल बीमा"],
  ["🛒", "Marketplace", "marketplace.html", "कृषि खरीद-बिक्री"],
  ["💬", "AI Farming Assistant", "assistant.html", "खेती में सहायता"],
  ["📰", "Agri News", "news.html", "कृषि समाचार"],
  ["👨‍🌾", "Farmer Community", "community.html", "किसान समुदाय"],
  ["📅", "Crop Calendar", "calendar.html", "फसल कैलेंडर"],
  ["🧑‍💼", "Admin Panel", "admin.html", "प्रशासन"],
  ["🛰️", "Satellite Monitoring", "satellite.html", "खेत की निगरानी"],
  ["🚁", "Drone Farming", "drone.html", "ड्रोन तकनीक"],
  ["📡", "Smart Sensors", "sensors.html", "सेंसर जानकारी"],
  ["🌽", "Yield Prediction", "yield.html", "उपज अनुमान"],
  ["📱", "Digital Farming", "digital-farming.html", "डिजिटल खेती"],
  ["🤝", "Direct Market", "direct-market.html", "सीधी बिक्री"],
  ["🚚", "Farm Logistics", "logistics.html", "परिवहन सुविधा"],
  ["🏦", "Farm Finance", "finance.html", "कृषि वित्त"],
  ["🎙️", "Voice Assistant", "voice.html", "आवाज से सहायता"],
  ["📚", "Offline Library", "offline-library.html", "ऑफलाइन जानकारी"],
  ["🐛", "Pest Detection", "pest-detection.html", "कीट पहचान"],
  ["🚰", "Water Management", "water-management.html", "जल प्रबंधन"],
  ["🧫", "Soil Testing", "soil-testing.html", "मिट्टी परीक्षण"],
  ["🏬", "Crop Storage", "storage.html", "फसल भंडारण"],
  ["👨‍💻", "About Farmly Kisan", "about.html", "हमारे बारे में"],
  ["⚙️", "Settings", "settings.html", "ऐप सेटिंग्स"]
];

document.addEventListener("DOMContentLoaded", () => {
  const isHome = location.pathname.endsWith("/") ||
                 location.pathname.endsWith("/index.html");

  const prefix = isHome ? "pages/" : "";

  // Dashboard feature cards
  const featureGrid = document.getElementById("featureGrid");

  if (featureGrid) {
    featureGrid.innerHTML = features.map(item => `
      <a class="feature-card" href="${prefix}${item[2]}">
        <div class="feature-icon">${item[0]}</div>
        <h3>${item[1]}</h3>
        <p>${item[3]}</p>
      </a>
    `).join("");
  }

  // Navigation links
  const sideLinks = document.getElementById("sideLinks");

  if (sideLinks) {
    sideLinks.innerHTML = features.map(item => `
      <a href="${prefix}${item[2]}">
        ${item[0]} ${item[1]}
      </a>
    `).join("");
  }

  // Mobile navigation
  const menuButton = document.getElementById("menuButton");
  const sidebar = document.getElementById("sidebar");

  if (menuButton && sidebar) {
    menuButton.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }

  // Current year
  document.querySelectorAll("[data-current-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Hindi / English language switch
  const languageButton = document.getElementById("languageButton");

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      const current = document.documentElement.lang || "hi";
      document.documentElement.lang =
        current === "hi" ? "en" : "hi";
      languageButton.textContent =
        current === "hi" ? "हिन्दी" : "English";
    });
  }
});
      
