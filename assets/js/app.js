
/* =========================================
   FARMLY KISAN - APP.JS
   Navigation + Language + Search
   ========================================= */

const farmlyFeatures = [
  ["🌾","Crop Information","फसल की जानकारी","crops.html","200+ crop details","200+ फसलों की जानकारी"],
  ["🌦️","Live Weather","लाइव मौसम","weather.html","Weather and forecasts","मौसम और पूर्वानुमान"],
  ["🏪","Mandi Rates","मंडी भाव","market.html","Market prices","मंडी के ताजा भाव"],
  ["🤖","P FARMY AI Doctor","P FARMY AI डॉक्टर","pfarmy.html","Crop disease identification","फसल की बीमारी पहचान"],
  ["🧪","Soil Health","मिट्टी का स्वास्थ्य","soil-health.html","Soil health information","मिट्टी की सेहत"],
  ["💧","Smart Irrigation","स्मार्ट सिंचाई","irrigation.html","Irrigation management","सिंचाई प्रबंधन"],
  ["🌱","Fertilizer Guide","खाद गाइड","fertilizer.html","Fertilizer information","खाद की जानकारी"],
  ["🚜","Farm Machinery","कृषि मशीनरी","machinery.html","Agricultural equipment","कृषि उपकरण"],
  ["🌿","Quality Seeds","उन्नत बीज","seeds.html","Seed information","बीज की जानकारी"],
  ["💰","Farm Expenses","खेती का खर्च","expenses.html","Track farming expenses","खेती का खर्च"],
  ["📈","Profit Calculator","लाभ कैलकुलेटर","profit.html","Profit and loss","लाभ और नुकसान"],
  ["🏛️","Government Schemes","सरकारी योजनाएँ","schemes.html","Farmer schemes","किसान योजनाएँ"],
  ["🛡️","Crop Insurance","फसल बीमा","insurance.html","Crop insurance information","फसल बीमा जानकारी"],
  ["🛒","Marketplace","मार्केटप्लेस","marketplace.html","Agriculture buying and selling","कृषि खरीद-बिक्री"],
  ["💬","AI Farming Assistant","AI कृषि सहायक","assistant.html","Farming assistance","खेती में सहायता"],
  ["📰","Agri News","कृषि समाचार","news.html","Agriculture news","कृषि समाचार"],
  ["👨‍🌾","Farmer Community","किसान समुदाय","community.html","Connect with farmers","किसानों से जुड़ें"],
  ["📅","Crop Calendar","फसल कैलेंडर","calendar.html","Crop planning calendar","फसल योजना कैलेंडर"],
  ["🧑‍💼","Admin Panel","एडमिन पैनल","admin.html","Administration","प्रशासन"],
  ["🛰️","Satellite Monitoring","सैटेलाइट निगरानी","satellite.html","Field monitoring","खेत की निगरानी"],
  ["🚁","Drone Farming","ड्रोन खेती","drone.html","Drone technology","ड्रोन तकनीक"],
  ["📡","Smart Sensors","स्मार्ट सेंसर","sensors.html","Sensor information","सेंसर जानकारी"],
  ["🌽","Yield Prediction","उपज अनुमान","yield.html","Crop yield prediction","फसल उपज का अनुमान"],
  ["📱","Digital Farming","डिजिटल खेती","digital-farming.html","Digital agriculture","डिजिटल कृषि"],
  ["🤝","Direct Market","सीधा बाजार","direct-market.html","Direct selling","सीधी बिक्री"],
  ["🚚","Farm Logistics","कृषि लॉजिस्टिक्स","logistics.html","Transport services","परिवहन सुविधा"],
  ["🏦","Farm Finance","कृषि वित्त","finance.html","Agricultural finance","कृषि वित्त"],
  ["🎙️","Voice Assistant","वॉइस असिस्टेंट","voice.html","Voice-based help","आवाज से सहायता"],
  ["📚","Offline Library","ऑफलाइन लाइब्रेरी","offline-library.html","Offline farming information","ऑफलाइन कृषि जानकारी"],
  ["🐛","Pest Detection","कीट पहचान","pest-detection.html","Pest identification","कीटों की पहचान"],
  ["🚰","Water Management","जल प्रबंधन","water-management.html","Water management","जल प्रबंधन"],
  ["🧫","Soil Testing","मिट्टी परीक्षण","soil-testing.html","Soil testing information","मिट्टी की जाँच"],
  ["🏬","Crop Storage","फसल भंडारण","storage.html","Crop storage information","फसल भंडारण"],
  ["⚙️","Settings","सेटिंग्स","settings.html","App settings","ऐप सेटिंग्स"],
  ["ℹ️","About Farmly Kisan","Farmly Kisan के बारे में","about.html","About our platform","हमारे प्लेटफॉर्म के बारे में"]
];

document.addEventListener("DOMContentLoaded", function () {

  let currentLanguage = "en";

  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const langToggle = document.getElementById("langToggle");
  const featureGrid = document.getElementById("featureGrid");
  const sideLinks = document.getElementById("sideLinks");
  const searchBox = document.getElementById("searchBox");

  const onFeaturePage = window.location.pathname.includes("/pages/");
  const pagePath = onFeaturePage ? "" : "pages/";

  /* MENU OPEN AND CLOSE */

  function openMenu() {
    if (sidebar) sidebar.classList.add("active");
    if (overlay) overlay.classList.add("show");
  }

  function closeMenu() {
    if (sidebar) sidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("show");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (sidebar && sidebar.classList.contains("active")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeMenu);
  }

  /* FEATURE LINKS */

  function renderFeatures(searchText = "") {
    const query = searchText.trim().toLowerCase();

    if (featureGrid) {
      featureGrid.innerHTML = "";
    }

    if (sideLinks) {
      sideLinks.innerHTML = "";
    }

    let count = 0;

    farmlyFeatures.forEach(function (item) {
      const icon = item[0];
      const name = currentLanguage === "en" ? item[1] : item[2];
      const description = currentLanguage === "en" ? item[4] : item[5];
      const file = item[3];

      const searchableText = item.join(" ").toLowerCase();

      if (!searchableText.includes(query)) return;

      count++;

      if (featureGrid) {
        const card = document.createElement("a");
        card.className = "feature-card";
        card.href = pagePath + file;

        const iconBox = document.createElement("div");
        iconBox.className = "feature-icon";
        iconBox.textContent = icon;

        const heading = document.createElement("h3");
        heading.textContent = name;

        const paragraph = document.createElement("p");
        paragraph.textContent = description;

        card.append(iconBox, heading, paragraph);
        featureGrid.appendChild(card);
      }

      if (sideLinks) {
        const link = document.createElement("a");
        link.className = "side-link";
        link.href = pagePath + file;
        link.textContent = icon + " " + name;
        sideLinks.appendChild(link);
      }
    });

    const countElement = document.getElementById("featureCount");

    if (countElement) {
      countElement.textContent = currentLanguage === "en"
        ? count + " FEATURES"
        : count + " सुविधाएँ";
    }

    const emptyMessage = document.getElementById("emptyMessage");

    if (emptyMessage) {
      emptyMessage.hidden = count !== 0;
      emptyMessage.textContent = currentLanguage === "en"
        ? "No matching features found."
        : "कोई सुविधा नहीं मिली।";
    }
  }

  /* SEARCH */

  if (searchBox) {
    searchBox.addEventListener("input", function () {
      renderFeatures(searchBox.value);
    });
  }

  /* LANGUAGE SWITCH */

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      currentLanguage = currentLanguage === "en" ? "hi" : "en";

      document.documentElement.lang = currentLanguage;

      document.querySelectorAll("[data-en][data-hi]").forEach(function (element) {
        element.textContent = currentLanguage === "en"
          ? element.dataset.en
          : element.dataset.hi;
      });

      langToggle.textContent =
        currentLanguage === "en" ? "हिन्दी" : "English";

      const welcome = document.getElementById("welcome");
      const heroText = document.getElementById("heroText");

      if (welcome) {
        welcome.textContent = currentLanguage === "en"
          ? "Welcome to Farmly Kisan — Piyush Srivastava"
          : "Farmly Kisan में आपका स्वागत है — Piyush Srivastava";
      }

      if (heroText) {
        heroText.textContent = currentLanguage === "en"
          ? "Your smart farming companion. Explore crop information, weather, mandi prices, farming tools and digital agriculture services in one place."
          : "आपका स्मार्ट कृषि साथी। फसल की जानकारी, मौसम, मंडी भाव, खेती के उपकरण और डिजिटल कृषि सेवाएँ एक ही जगह पाएँ।";
      }

      if (searchBox) {
        searchBox.placeholder = currentLanguage === "en"
          ? "Search farming features..."
          : "कृषि सुविधाएँ खोजें...";
      }

      renderFeatures(searchBox ? searchBox.value : "");
    });
  }

  /* CURRENT YEAR */

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* FIRST RENDER */

  renderFeatures();

});
        
