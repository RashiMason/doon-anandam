// --- JAVASCRIPT IMPLEMENTATION ---

// --- CONFIGURATION ---
const PAGES = {
  HOME: "Home",
  AMENITIES: "Amenities",
  PLANS: "Floor Plans",
  LOCATION: "Location",
  BLOG: "Blog/Updates",
  PORTFOLIO: "Portfolio",
  INQUIRE: "Inquire Now",
  // NEW DETAIL PAGES
  TWO_BHK_DETAIL: "2BHK Detail",
  THREE_BHK_DETAIL: "3BHK Detail",
  PENTHOUSE_DETAIL: "Penthouse Detail",
};

const NAV_ITEMS = [
  { name: PAGES.HOME, icon: "Home" },
  { name: PAGES.AMENITIES, icon: "Zap" },
  { name: PAGES.PLANS, icon: "Layout" },
  { name: PAGES.LOCATION, icon: "MapPin" },
  { name: PAGES.BLOG, icon: "BookOpen" },
  { name: PAGES.PORTFOLIO, icon: "Code", className: "text-white" },
  {
    name: PAGES.INQUIRE,
    icon: "Mail",
    className: "text-indigo-950 font-bold",
  },
];

// --- PROPERTY DATA MODEL (NEW) ---
const PROPERTY_DETAILS = {
  "2BHK": {
    key: "2BHK",
    title: "1BHK",
    area: "900 sq. ft.",
    price: "Starting at ₹1.5 Cr",
    locationDetail: "East Wing, Floors 4-10",
    features: [
      "Spacious Balcony",
      "Modular Kitchen with utility",
      "One dedicated parking slot",
    ],
    description:
      "Perfectly sized for young professionals or small families, the 2 BHK suites maximize space and natural light. Enjoy the seamless flow between the living area and the panoramic balcony.",
    heroImageTag: "./assests/img/luxury-main.png", // Corrected path
    floorPlanTag:
      "https://placehold.co/600x400/1e1b4b/ffffff?text=Floor+Plan+Schematic:+Luxury+2+BHK",
    threeDTag:
      "https://placehold.co/600x400/e9a30b/ffffff?text=3D+Interior+View:+2BHK+Living+Room",
    amenities: [
      "Smart lighting controls",
      "VRV Air Conditioning",
      "Premium marble flooring",
      "Modern bathroom fittings",
      "High-speed internet ready",
    ],
  },
  "3BHK": {
    key: "3BHK",
    title: "2BHK",
    area: "1800 sq. ft.",
    price: "Starting at ₹2.2 Cr",
    locationDetail: "Central Wing, Floors 11-18",
    features: [
      "Master Suite with walk-in closet",
      "Large Family Living Hall",
      "Optional Servant Quarter space",
    ],
    description:
      "Designed for larger families seeking opulence and space, the Grande 3 BHK offers unparalleled comfort. Panoramic windows provide breathtaking views of the Mussoorie hills.",
    heroImageTag: "./assests/img/grande.png", // Corrected path
    floorPlanTag:
      "https://placehold.co/600x400/1e1b4b/ffffff?text=Floor+Plan+Schematic:+Grande+3+BHK",
    threeDTag:
      "https://placehold.co/600x400/e9a30b/ffffff?text=3D+Interior+View:+3BHK+Master+Suite",
    amenities: [
      "Dedicated lift access",
      "Video door phone security",
      "Imported sanitary fittings",
      "Double balcony access",
      "Soundproofed windows",
    ],
  },
  PENTHOUSE: {
    key: "PENTHOUSE",
    title: "4BHK",
    area: "7500 sq. ft.",
    price: "Price upon Request",
    locationDetail: "Top Floor, Exclusive Access",
    features: [
      "Private Terrace Garden",
      "Double-Height Living Space",
      "Customizable Smart Interiors",
    ],
    description:
      "The ultimate statement of luxury. These exclusive penthouses offer expansive, customized living spaces with private outdoor retreats, providing a villa-like experience above the city.",
    heroImageTag: "./assests/img/sky.png", // Corrected path
    floorPlanTag:
      "https://placehold.co/600x400/1e1b4b/ffffff?text=Floor+Plan+Schematic:+Sky+Penthouse",
    threeDTag:
      "https://placehold.co/600x400/e9a30b/ffffff?text=3D+Exterior+View:+Penthouse+Terrace",
    amenities: [
      "Private plunge pool option",
      "Personal elevator lobby",
      "Highest-grade fittings and finishes",
      "Sky-deck entertainment area",
      "270-degree panoramic views",
    ],
  },
};

let currentPage = PAGES.HOME;
let isAuthReady = true;

// --- CORE NAVIGATION AND RENDERING ---

// --- HEADER FIX: This function now also closes the mobile menu ---
const navigateTo = (pageName) => {
  currentPage = pageName;
  renderPage();
  updateNavActiveState();
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Hides the mobile menu after navigation
  const mobileMenuLinks = document.getElementById("mobile-menu-links");
  if (mobileMenuLinks && !mobileMenuLinks.classList.contains("hidden")) {
    mobileMenuLinks.classList.add("hidden");
  }
};

const updateNavActiveState = () => {
  document.querySelectorAll("#nav-menu button").forEach((button) => {
    const page = button.getAttribute("data-page");

    // Standard link styling (text-only)
    const activeLinkClasses =
      "text-white border-b-2 border-accent bg-transparent";
    const defaultLinkClasses =
      "text-amber-500 hover:text-white border-b-2 border-transparent hover:border-amber-500/50 bg-transparent";

    // Button link styling (for INQUIRE NOW)
    const inquireButtonClasses =
      "bg-accent text-indigo-950 hover:bg-amber-400 border-2 border-accent";

    // Only pages defined in NAV_ITEMS are active in the header menu
    const isNavPage = NAV_ITEMS.some((item) => item.name === page);

    if (!isNavPage) return; // Ignore detail pages for header state

    if (page === PAGES.INQUIRE) {
      // Inquire button is always styled differently (filled background)
      button.className = button.className.replace(
        defaultLinkClasses,
        inquireButtonClasses
      );
      button.classList.add(...inquireButtonClasses.split(" "));
      button.classList.remove(...activeLinkClasses.split(" "));
    } else if (
      page === currentPage ||
      ((currentPage === PAGES.TWO_BHK_DETAIL ||
        currentPage === PAGES.THREE_BHK_DETAIL ||
        currentPage === PAGES.PENTHOUSE_DETAIL) &&
        page === PAGES.PLANS)
    ) {
      // Highlight 'Floor Plans' if any detail page is active
      button.className = button.className.replace(
        defaultLinkClasses,
        activeLinkClasses
      );
      button.classList.add(...activeLinkClasses.split(" "));
      button.classList.remove(...defaultLinkClasses.split(" "));
    } else {
      // Default standard link
      button.className = button.className.replace(
        activeLinkClasses,
        defaultLinkClasses
      );
      button.classList.add(...defaultLinkClasses.split(" "));
      button.classList.remove(...activeLinkClasses.split(" "));
    }
  });
};

const renderPage = () => {
  const content = document.getElementById("main-content");
  let pageContent = "";

  switch (currentPage) {
    case PAGES.HOME:
      pageContent = generateHomePage();
      break;
    case PAGES.AMENITIES:
      pageContent = generateAmenitiesPage();
      break;
    case PAGES.PLANS:
      pageContent = generateFloorPlansPage();
      break;
    case PAGES.LOCATION:
      pageContent = generateLocationPage();
      break;
    case PAGES.BLOG:
      pageContent = generateBlogPage();
      break;
    case PAGES.PORTFOLIO:
      pageContent = generatePortfolioPage();
      break;
    case PAGES.INQUIRE:
      pageContent = generateInquirePage();
      break;
    // NEW DETAIL PAGE ROUTES
    case PAGES.TWO_BHK_DETAIL:
      pageContent = generatePropertyDetailPage(PROPERTY_DETAILS["2BHK"]);
      break;
    case PAGES.THREE_BHK_DETAIL:
      pageContent = generatePropertyDetailPage(PROPERTY_DETAILS["3BHK"]);
      break;
    case PAGES.PENTHOUSE_DETAIL:
      pageContent = generatePropertyDetailPage(PROPERTY_DETAILS["PENTHOUSE"]);
      break;
    default:
      pageContent = generateHomePage();
  }

  content.innerHTML = pageContent;

  // Critical fix: Manually execute icon replacement after content is set
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Re-attach event listeners specific to the rendered page
  if (currentPage === PAGES.INQUIRE) {
    attachInquireFormListener();
  }
};

// --- COMMON COMPONENTS HTML GENERATION ---

const generateHeaderNav = () => {
  const navMenu = document.getElementById("nav-menu");

  // Default styling for the text links (accent color text on dark background)
  const defaultLinkClass =
    "text-amber-500 hover:text-white border-b-2 border-transparent hover:border-amber-500/50 bg-transparent";

  // Styling for the distinct INQUIRE button (filled background)
  const inquireButtonClasses =
    "bg-accent text-indigo-950 hover:bg-amber-400 border-2 border-accent rounded-md py-2 px-3";

  navMenu.innerHTML = NAV_ITEMS.map((item) => {
    let classes = defaultLinkClass;

    // Special handling for INQUIRE button
    if (item.name === PAGES.INQUIRE) {
      classes = inquireButtonClasses;
    }

    return `
                <button
                    data-page="${item.name}"
                    onclick="navigateTo('${item.name}')"
                    class="
                        inline-flex items-center px-3 py-1 text-sm font-medium transition duration-150 ease-in-out
                        ${classes}
                    "
                >
                    ${item.name}
                </button>
            `;
  }).join("");
};

const generatePromoBannerSection = () => {
  return `
    <section class="py-4 bg-indigo-950 sm:h-[12vh]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div class="flex items-center">
            ${IconElement("gift", "flex-shrink-0 w-10 h-10 text-accent mr-4")}
            <div class="text-center md:text-left">
              <h3 class="text-xl font-bold text-white mb-1">Exclusive Early Bird Offer</h3>
              <p class="text-base text-amber-500">
                Be among the first 25 bookings to receive a ₹2,000 discount on your new luxury suite.
              </p>
            </div>
          </div>

          <div class="flex-shrink-0 mt-4 md:mt-0">
            <button
              onclick="navigateTo('${PAGES.INQUIRE}')"
              class="
                px-5 py-2.5 text-base font-semibold rounded-lg shadow-md transition transform duration-300
                bg-accent text-indigo-950 hover:bg-amber-400 hover:shadow-lg hover:-translate-y-1
              "
            >
              Claim Your Offer Now
              ${IconElement("arrow-right", "inline ml-2 w-5 h-5")}
            </button>
          </div>

        </div>
      </div>
    </section>
  `;
};

// --- HEADER FIX: This new function builds the mobile menu ---
const generateMobileNav = () => {
  const navMenu = document.getElementById("mobile-menu-links");
  if (!navMenu) return;

  // Generate nav items, including 'Inquire Now' with special styling
  const navItemsHTML = NAV_ITEMS.map((item) => {
    // Default classes
    let classes = "text-amber-400 hover:text-white";

    // Special styling for 'Inquire Now'
    if (item.name === PAGES.INQUIRE) {
      classes =
        "inline-flex items-center px-3 py-1 mb-4 text-sm font-medium transition duration-150 ease-in-out bg-accent text-indigo-950 hover:bg-amber-400 border-2 rounded-md";
    }

    return `

      <button
        data-page="${item.name}"
        onclick="navigateTo('${item.name}')"
        class="
          block w-full text-left px-5 py-4 text-sm font-medium transition duration-150 ease-in-out
          ${classes}
        "
      >
        ${item.name}
      </button>
    `;
  }).join("");

  // Inject into mobile menu
  navMenu.innerHTML = navItemsHTML;
};

// --- HEADER FIX: This new function shows/hides the mobile menu ---
const toggleMobileMenu = () => {
  const mobileMenuLinks = document.getElementById("mobile-menu-links");
  if (mobileMenuLinks) {
    mobileMenuLinks.classList.toggle("hidden");
  }
};

// Helper function for icon elements (now using data-lucide attribute)
const IconElement = (name, className = "w-5 h-5 mr-2") => {
  // We use "color-accent" as a default class now
  return `<i data-lucide="${name}" class="${className} color-accent"></i>`;
};

const generateCTAButton = (text, pageName, primary = true) => {
  const primaryClasses =
    "bg-accent text-indigo-950 hover:bg-amber-400 hover:shadow-2xl hover:-translate-y-1";
  const secondaryClasses =
    "bg-transparent border-2 border-accent color-accent hover:bg-amber-500 hover:text-indigo-950";

  return `
            <button
                onclick="navigateTo('${pageName}')"
                class="
                    px-8 py-3 mt-4 text-lg font-semibold rounded-lg shadow-xl transition transform duration-300
                    ${primary ? primaryClasses : secondaryClasses}
                "
            >
                ${text}
                ${IconElement("arrow-right", "inline ml-2 w-5 h-5")}
            </button>
        `;
};

const generateSection = (title, subtitle, content, className = "") => `
            <section class="py-16 md:py-24 bg-gray-50 ${className}">
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 class="text-4xl md:text-5xl font-extrabold text-center mb-2 color-accent">
                        ${title}
                    </h2>
                    ${
                      subtitle
                        ? `
                        <p class="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                            ${subtitle}
                        </p>
                        `
                        : ""
                    }
                    ${content}
                </div>
            </section>
        `;

const generateFeatureCard = (iconName, title, description) => `
            <div class="p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-amber-500">
                <i data-lucide="${iconName}" class="color-accent w-8 h-8 mb-4"></i>
                <h3 class="text-xl font-bold text-gray-800 mb-2">${title}</h3>
                <p class="text-gray-600">${description}</p>
            </div>
        `;

// --- PAGE 1: HOME PAGE ---

const generateIntroSection = () => {
  const stats = [
    {
      icon: "building-2",
      title: "Total Floors",
      value: "G+9",
    },
    {
      icon: "layout",
      title: "Land Parcel",
      value: "4857 sqmtr",
    },
    {
      icon: "map-pin",
      title: "Location",
      value: "SIIDCUL IT Park",
    },
  ];

  return `
    <section class="py-16 md:py-24 bg-white">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
                WELCOME TO DOON ANANDAM
            </p>
            
            <h2 class="text-4xl md:text-5xl font-extrabold color-accent mb-8 max-w-4xl mx-auto">
                AN EXCLUSIVE HEAVEN OF LUXURY IN DEHRADUN'S PRIME LOCATION
            </h2>

            <div class="max-w-4xl mx-auto">
                <p class="text-lg text-gray-700 mb-6">
                    Presenting DOON ANANDAM- a heaven of elegance and exclusivity, designed for those who seek the finest in life. Set against the breathtaking backdrop of Dehradun's lush green landscapes, this elite development redefines luxury living with impeccable architecture, world-class amenities, and an ambiance of pure sophistication. Strategically located next to Doon Square, at the epicenter of SIIDCUL IT Park, DOON ANANDAM offers a privileged lifestyle in the most sought-after address in Dehradun. Spanning across acres of prime real estate, this prestigious project is an architectural masterpiece, featuring ultra-luxurious residences, premium retail, and elite recreational spaces, all curated to perfection.
                </p>
                <p class="text-lg text-gray-700 italic">
                    At DOON ANANDAM, you don't just invest in real estate-you invest in a legacy of grandeur and distinction.
                </p>
            </div>

            <hr class="w-48 mx-auto my-12 border-t border-amber-500/50" />

            <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                ${stats
                  .map(
                    (stat) => `
                    <div class="text-center">
                        ${IconElement(
                          stat.icon,
                          "w-12 h-12 mx-auto color-accent mb-4"
                        )}
                        <p class="text-sm font-medium text-gray-500 uppercase tracking-wider">${
                          stat.title
                        }</p>
                        <p class="text-2xl font-bold text-navy mt-1">${
                          stat.value
                        }</p>
                    </div>
                `
                  )
                  .join("")}
            </div>

        </div>
    </section>
    `;
};

const generateFeaturesSection = () => {
  const features = [
    { icon: "hotel", title: "Luxurious Suite" },
    { icon: "coffee", title: "Club House" },
    { icon: "waves", title: "Swimming Pool" },
    { icon: "dumbbell", title: "Gym" },
    { icon: "sparkles", title: "Spa" },
    { icon: "utensils-crossed", title: "Food Court" },
    { icon: "wine", title: "Fine Dining" },
    { icon: "store", title: "Retail Area" },
  ];

  const sectionBgColor = "#f59e0b"; // A gold/brown color
  const iconColor = "#f59e0b"; // Darker gold for text/icons on white

  return `
    <section class="py-16 md:py-24" style="background-color: ${sectionBgColor};">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-4xl md:text-5xl font-extrabold text-center mb-12 text-white" style="letter-spacing: 0.1em;">
                FEATURES & AMENITIES
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                ${features
                  .map(
                    (feature) => `
                    <div class="bg-white/90 rounded-lg p-6 text-center shadow-lg transition duration-300 hover:bg-white hover:shadow-2xl hover:-translate-y-1 cursor-pointer">
                        <i data-lucide="${feature.icon}" class="w-12 h-12 mx-auto mb-4" style="color: ${iconColor};"></i>
                        <p class="text-base font-semibold" style="color: ${iconColor};">${feature.title}</p>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </div>
    </section>
    `;
};

// --- NEW PROMOTIONAL BANNER SECTION ---

const generateLocationAdvantagesSection = () => {
  const advantages = [
    { icon: "kanban", title: "Rajpur Road", time: "5 Minutes" },
    { icon: "train-track", title: "Railway Station", time: "15 Minutes" },
    { icon: "plane", title: "Airport", time: "30 Minutes" },
    { icon: "mountain", title: "Mussoorie", time: "45 Minutes" },
    { icon: "landmark", title: "Rishikesh", time: "45 Minutes" },
    { icon: "waves", title: "Haridwar", time: "1 Hour" },
  ];

  return `
    <section class="bg-[#faf5f1] py-12">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        <div class="rounded-lg overflow-hidden  min-h-[520px]">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.5600635753885!2d78.08209947518922!3d30.363450574764574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d73bbad8039f%3A0x6c8e2acacd3b452e!2sAmetek%20Doon%20Square!5e0!3m2!1sen!2sin!4v1762578631417!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>

        <div class="flex flex-col justify-center py-6">
          <h2 class="text-3xl font-semibold mb-6 title-font text-[#f59e0b] text-center lg:text-left" style="letter-spacing: 0.1em;">
            LOCATION ADVANTAGES
          </h2>
          <hr class="border-[#d1b48c] mb-8 w-2/3 mx-auto lg:mx-0" />

          <div class="grid sm:grid-cols-2 gap-6">
            ${advantages
              .map(
                (item) => `
              <div class="flex items-center gap-4  p-4 rounded-lg  border border-[#f2e6d0]">
                <div class="icon-box w-12 h-12 flex items-center justify-center rounded-md flex-shrink-0">
                  <i data-lucide="${item.icon}" class="w-6 text-[#f59e0b] h-6"></i>
                </div>
                <div>
                  <h3 class="text-base font-semibold text-[#f59e0b]">${item.title}</h3>
                  <p class="text-sm text-gray-600">${item.time}</p>
                </div>
              </div>
            `
              )
              .join("")}

            <div class="flex items-center gap-4 p-4 rounded-lg  border border-[#f2e6d0] sm:col-span-2">
              <div class="icon-box w-12 h-12 flex items-center justify-center rounded-md flex-shrink-0">
                <i data-lucide="car-front" class="w-6 h-6 text-[#f59e0b]"></i> 
              </div>
              <div>
                <h3 class="text-base font-semibold text-[#f59e0b]">
                  Dehradun Expressway
                </h3>
                <p class="text-sm text-gray-600">
                  Delhi to Dehradun drive in 2.5 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

const generateHomePage = () => {
  const heroSection = `
            <div class="relative ">
                <div class="relative w-full h-[500px] md:h-[700px] overflow-hidden">
                    <img src="./assests/img/home.png" onerror="this.onerror=null;this.src='https://placehold.co/1200x700/1e1b4b/ffffff?text=Doon+Anandam+Luxury';" class="absolute inset-0 w-full h-full object-cover filter blur-sm" alt="Luxury Residence Exterior"/>
                    <div class="absolute inset-0  flex items-center justify-center">
                        <div class="text-center max-w-4xl px-4 z-10 text-white">
                            <h1 class="text-3xl md:text-7xl font-extrabold leading-tight tracking-tighter mb-4">
                                AN OASIS OF 5-STAR LUXURY SUITES
                            </h1>
                            <p class="text-md md:text-2xl font-light mb-8 max-w-2xl mx-auto">
                                Your residence, fully loaded with clubs and pool facilities, matching the ambiance and service standards of a 5-star hotel. Experience grandeur in a pollution-free environment.
                            </p>
                            ${generateCTAButton(
                              "Discover Your Retreat",
                              PAGES.PLANS
                            )}
                        </div>
                    </div>
                </div>
            </div>
            `;

  const introSection = generateIntroSection();
  const promoSection = generatePromoBannerSection();
  const luxuryProposition = generateSection(
    "The Doon Anandam Advantage",
    "Where 5-Star Sophistication Meets Timeless Beauty.",
    `
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
                <div class="md:col-span-2 lg:col-span-1 rounded-xl overflow-hidden shadow-2xl">
                     <img src="./assests/img/lobby.png" onerror="this.onerror=null;this.src='./assets/img/lobby.png';" class="w-full h-full object-cover" alt="Luxury Interior Lobby"/>
                </div>
                ${generateFeatureCard(
                  "star",
                  "5-Star Luxury Suites",
                  "Opulent residences fully loaded with amenities and managed to hotel standards, ensuring true 5-star living."
                )}
                ${generateFeatureCard(
                  "map-pin",
                  "Highly Central Location",
                  "Unmatched proximity in the heart of Dehradun, offering easy city access while maintaining a serene, elite retreat atmosphere."
                )}
                ${generateFeatureCard(
                  "users",
                  "Exclusive Club & Pool",
                  "Access the fully loaded club and swimming pool facility, comparable to the best 5-star hotel services in the region."
                )}
            </div>
            `,
    "bg-gray-50"
  );

  const featuresSection = generateFeaturesSection();
  const locationSection = generateLocationAdvantagesSection();

  return (
    promoSection +
    heroSection +
    introSection +
    luxuryProposition +
    featuresSection +
    locationSection
  );
};

// --- PAGE 2: AMENITIES PAGE ---
const generateAmenityItem = (iconName, title, description) => `
            <div class="p-6 bg-white rounded-xl shadow-lg border-b-4 border-indigo-950">
                <div class="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 color-navy">
                    <i data-lucide="${iconName}" class="color-accent w-8 h-8"></i>
                </div>
                <h3 class="text-lg font-bold text-gray-800 mb-1">${title}</h3>
                <p class="text-sm text-gray-500">${description}</p>
            </div>
        `;

const generateAmenitiesPage = () => {
  const content = `
            <div class="mb-12 rounded-xl overflow-hidden shadow-2xl h-80">
                <img src="./assests/img/aminities.png" onerror="this.onerror=null;this.src='https://placehold.co/1200x320/1e1b4b/ffffff?text=World+Class+Facilities';" class="w-full h-full object-cover object-center" alt="Amenities View"/>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                ${generateAmenityItem(
                  "users",
                  "The 5-Star Club & Pool",
                  "A fully loaded facility featuring a state-of-the-art swimming pool, gymnasium, and banquet hall, managed to hotel standards."
                )}
                ${generateAmenityItem(
                  "check-circle",
                  "24/7 Multi-Tier Security",
                  "Enhanced surveillance and security protocols ensuring complete privacy and safety."
                )}
                ${generateAmenityItem(
                  "smartphone",
                  "Smart Home Integration",
                  "Seamless control of lighting, climate, and security via integrated digital systems."
                )}
                ${generateAmenityItem(
                  "clock",
                  "Uninterrupted Utility Supply",
                  "Superior power backup and water distribution systems for a life of comfort."
                )}
                ${generateAmenityItem(
                  "zap",
                  "Designer Landscaping",
                  "Lush, curated green spaces and gardens creating a tranquil, resort-like atmosphere."
                )}
                ${generateAmenityItem(
                  "layout",
                  "Dedicated Childrens Zone",
                  "Safe and supervised areas for children's activities and recreation."
                )}
                ${generateAmenityItem(
                  "book-open",
                  "Reading Lounge & Library",
                  "A quiet, luxurious space for contemplation and leisure reading."
                )}
                ${generateAmenityItem(
                  "mail",
                  "Concierge Services",
                  "Personalized assistance for bookings, maintenance, and resident needs."
                )}
            </div>
            `;
  return generateSection(
    "Bespoke 5-Star Amenities",
    "An extraordinary living experience designed for the elite, focused on resort-like facilities.",
    content
  );
};

// --- PAGE 3: FLOOR PLANS PAGE ---
const generatePlanCard = (title, area, features, navigateToPage) => `
            <div 
                onclick="navigateTo('${navigateToPage}')"
                class="p-8 rounded-xl shadow-xl bg-white flex flex-col h-full border-2 border-gray-100 hover:bg-[#1e1b4b] transition duration-300 group cursor-pointer hover:shadow-2xl hover:scale-[1.02]"
            >
                <h3 class="text-2xl font-bold mb-2 color-accent group-hover:text-white transition duration-300">${title}</h3>
                <p class="text-lg font-semibold text-gray-700 mb-4 group-hover:text-gray-300 transition duration-300">${area}</p>
                <ul class="space-y-3 flex-grow">
                    ${features
                      .map(
                        (feature) => `
                        <li class="flex items-start text-gray-600 group-hover:text-gray-400 transition duration-300">
                            ${IconElement(
                              "chevron-right",
                              "w-5 h-5 mr-2 flex-shrink-0 color-accent group-hover:text-white"
                            )}
                            ${feature}
                        </li>
                    `
                      )
                      .join("")}
                </ul>
                <div class="mt-6 text-center">
                    <button class="px-4 py-2 text-sm font-semibold rounded-md bg-amber-500 text-indigo-950 hover:bg-amber-400 transition">
                        View Details
                    </button>
                </div>
            </div>
        `;

const generateFloorPlansPage = () => {
  const content = `
            <div class="max-w-2xl mx-auto mb-12 rounded-xl overflow-hidden shadow-2xl border-4 border-accent">
                <div class="p-4 bg-white text-center text-sm text-gray-500">Representative Floor Plan Visualization</div>
                <img src="./assests/img/floor.png" onerror="this.onerror=null;this.src='https://placehold.co/800x400/1e1b4b/ffffff?text=Plan+Schematic';" class="w-full h-full object-cover" alt="Floor Plan Schematic"/>
            </div>
            <div class="grid lg:grid-cols-3 gap-8">
                ${generatePlanCard(
                  PROPERTY_DETAILS["2BHK"].title,
                  PROPERTY_DETAILS["2BHK"].area,
                  PROPERTY_DETAILS["2BHK"].features,
                  PAGES.TWO_BHK_DETAIL
                )}
                ${generatePlanCard(
                  PROPERTY_DETAILS["3BHK"].title,
                  PROPERTY_DETAILS["3BHK"].area,
                  PROPERTY_DETAILS["3BHK"].features,
                  PAGES.THREE_BHK_DETAIL
                )}
                ${generatePlanCard(
                  PROPERTY_DETAILS["PENTHOUSE"].title,
                  PROPERTY_DETAILS["PENTHOUSE"].area,
                  PROPERTY_DETAILS["PENTHOUSE"].features,
                  PAGES.PENTHOUSE_DETAIL
                )}
            </div>
            <div class="text-center mt-12">
                ${generateCTAButton(
                  "Download Complete Brochure",
                  PAGES.INQUIRE,
                  false
                )}
            </div>
            `;
  return generateSection(
    "Thoughtfully Designed Residences",
    "Discover layouts that blend space, light, and luxury.",
    content
  );
};

// --- NEW: PROPERTY DETAIL PAGE GENERATOR ---
const generatePropertyDetailPage = (data) => {
  return `
            <div class="bg-white min-h-[80vh] pt-0">
                <div class="relative w-full h-96 overflow-hidden">
                    <img src="${
                      data.heroImageTag
                    }" onerror="this.onerror=null;this.src='${
    data.heroImageTag
  }';" class="w-full h-full object-cover" alt="${data.title} Hero Image"/>
                    <div class="absolute inset-0 flex items-end p-8">
                        <div class="text-white max-w-4xl">
                            <h1 class="text-4xl md:text-6xl font-extrabold mb-2">${
                              data.title
                            }</h1>
                            <p class="text-xl font-light text-amber-300">${
                              data.area
                            } of Bespoke Luxury</p>
                        </div>
                    </div>
                </div>

                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    
                    <div class="grid md:grid-cols-3 gap-6 mb-12 bg-gray-50 p-6 rounded-xl shadow-lg border-b-4 border-accent">
                        <div class="text-center">
                            ${IconElement(
                              "tag",
                              "w-8 h-8 mx-auto mb-2 text-indigo-950"
                            )}
                            <p class="text-2xl font-bold text-indigo-950">${
                              data.price
                            }</p>
                            <p class="text-sm text-gray-500">Estimated Base Price</p>
                        </div>
                        <div class="text-center">
                            ${IconElement(
                              "maximize-2",
                              "w-8 h-8 mx-auto mb-2 text-indigo-950"
                            )}
                            <p class="text-2xl font-bold text-indigo-950">${
                              data.area
                            }</p>
                            <p class="text-sm text-gray-500">Carpet Area (Approx)</p>
                        </div>
                        <div class="text-center">
                            ${IconElement(
                              "building",
                              "w-8 h-8 mx-auto mb-2 text-indigo-950"
                            )}
                            <p class="text-2xl font-bold text-indigo-950">${
                              data.locationDetail
                            }</p>
                            <p class="text-sm text-gray-500">Tower/Floor Allocation</p>
                        </div>
                    </div>

                    <div class="mb-12">
                        <h2 class="text-3xl font-bold text-indigo-950 mb-4">The Residence Overview</h2>
                        <p class="text-lg text-gray-700">${data.description}</p>
                    </div>
                    
                    <div class="grid lg:grid-cols-2 gap-8 mb-12">
                        <div>
                            <h3 class="text-2xl font-bold color-accent mb-4 flex items-center">
                                ${IconElement(
                                  "layout",
                                  "w-6 h-6 mr-2"
                                )} Detailed Floor Plan
                            </h3>
                            <div class="rounded-xl overflow-hidden shadow-xl border-4 border-gray-100">
                                <img src="${
                                  data.floorPlanTag
                                }" onerror="this.onerror=null;this.src='${
    data.floorPlanTag
  }';" class="w-full h-auto object-cover" alt="Floor Plan"/>
                            </div>
                            <p class="mt-2 text-sm text-gray-500">Note: Dimensions and plan are illustrative and subject to change.</p>
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold color-accent mb-4 flex items-center">
                                ${IconElement(
                                  "monitor",
                                  "w-6 h-6 mr-2"
                                )} 3D Digital View
                            </h3>
                            <div class="rounded-xl overflow-hidden shadow-xl border-4 border-gray-100">
                                <img src="${
                                  data.threeDTag
                                }" onerror="this.onerror=null;this.src='${
    data.threeDTag
  }';" class="w-full h-auto object-cover" alt="3D View"/>
                            </div>
                            <p class="mt-2 text-sm text-gray-500">Conceptual rendering of the finished unit/area.</p>
                        </div>
                    </div>

                    <div class="py-12 bg-gray-50 rounded-xl shadow-inner mb-12">
                        <h2 class="text-3xl font-bold text-indigo-950 text-center mb-8">Exclusive Unit Amenities</h2>
                        <div class="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            ${data.amenities
                              .map(
                                (amenity) => `
                                <div class="flex items-center p-3 bg-white rounded-lg shadow-md">
                                    ${IconElement(
                                      "check-circle",
                                      "w-5 h-5 mr-3 flex-shrink-0 text-green-500"
                                    )}
                                    <span class="text-gray-700">${amenity}</span>
                                </div>
                            `
                              )
                              .join("")}
                        </div>
                    </div>
                    
                    <div class="text-center">
                        <h3 class="text-3xl font-bold text-indigo-950 mb-4">Ready to See This Home?</h3>
                        <p class="text-lg text-gray-600 mb-6">Book a virtual or in-person site visit tailored to the ${
                          data.area
                        } unit plan.</p>
                        ${generateCTAButton(
                          "Inquire about this Unit",
                          PAGES.INQUIRE
                        )}
                    </div>

                    <div class="text-center mt-10">
                        <button onclick="navigateTo('${
                          PAGES.PLANS
                        }')" class="text-amber-600 hover:text-amber-800 font-medium transition duration-150 flex items-center mx-auto">
                            ${IconElement(
                              "arrow-left",
                              "w-5 h-5 mr-1 text-amber-600"
                            )} Back to All Plans
                        </button>
                    </div>
                </div>
            </div>
            `;
};

// --- START OF FIX: This function is new and replaces your old location page ---
// --- PAGE 4: LOCATION PAGE ---
const generateLocationPage = () => {
  const advantages = [
    { icon: "kanban", title: "Rajpur Road", time: "5 Minutes" },
    { icon: "train-track", title: "Railway Station", time: "15 Minutes" },
    { icon: "plane", title: "Airport", time: "30 Minutes" },
    { icon: "mountain", title: "Mussoorie", time: "45 Minutes" },
    { icon: "landmark", title: "Rishikesh", time: "45 Minutes" },
    { icon: "waves", title: "Haridwar", time: "1 Hour" },
  ];

  // This is the HTML from your latest request, converted to a template string
  const content = `
        <div class="grid lg:grid-cols-2 gap-10 items-stretch">
            
            <div class="rounded-lg overflow-hidden  min-h-[520px]">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3442.5600635753885!2d78.08209947518922!3d30.363450574764574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d73bbad8039f%3A0x6c8e2acacd3b452e!2sAmetek%20Doon%20Square!5e0!3m2!1sen!2sin!4v1762578631417!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

                
            </div>

            <div class="flex flex-col justify-center py-6">
                <h2 class="text-3xl font-semibold mb-6 title-font text-[#f59e0b] text-center lg:text-left" style="letter-spacing: 0.1em;">
                    LOCATION ADVANTAGES
                </h2>
                <hr class="border-[#d1b48c] mb-8 w-2/3 mx-auto lg:mx-0" />

                <div class="grid sm:grid-cols-2 gap-6">
                    ${advantages
                      .map(
                        (item) => `
                        <div class="flex items-center gap-4  p-4 rounded-lg border border-[#f2e6d0]">
                            <div class="icon-box w-12 h-12 flex items-center justify-center rounded-md flex-shrink-0">
                                <i data-lucide="${item.icon}" class="w-6 text-[#f59e0b] h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-base font-semibold text-[#f59e0b]">${item.title}</h3>
                                <p class="text-sm text-gray-600">${item.time}</p>
                            </div>
                        </div>
                    `
                      )
                      .join("")}

                    <div class="flex items-center gap-4  p-4 rounded-lg  border border-[#f2e6d0] sm:col-span-2">
                        <div class="icon-box w-12 h-12 flex items-center justify-center rounded-md flex-shrink-0">
                            <i data-lucide="car-front" class="w-6 h-6 text-[#f59e0b]"></i> 
                        </div>
                        <div>
                            <h3 class="text-base font-semibold text-[#f59e0b]">
                                Dehradun Expressway
                            </h3>
                            <p class="text-sm text-gray-600">
                                Delhi to Dehradun drive in 2.5 hours
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

  // This replaces the old `generateSection` call for the location page
  return `
        <section class="py-12 bg-[#faf5f1]">
            <div class="max-w-7xl mx-auto px-6">
                ${content}
            </div>
        </section>
    `;
};
// --- END OF FIX ---

// --- PAGE 5: BLOG/UPDATES PAGE ---
const generateBlogPostCard = (title, summary, date, pageToNavigate) => `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition duration-300 transform hover:-translate-y-1" onclick="navigateTo('${pageToNavigate}')">
                <div class="p-6">
                    <p class="text-sm text-amber-600 mb-1">${date}</p>
                    <h3 class="text-xl font-bold text-indigo-950 mb-3 group-hover:color-accent transition duration-300">${title}</h3>
                    <p class="text-gray-600 mb-4">${summary}</p>
                    <button onclick="event.stopPropagation(); alert('Simulated: Navigating to blog post details.');" class="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium">
                        Read More
                        ${IconElement("arrow-right", "w-4 h-4 ml-1")}
                    </button>
                </div>
            </div>
        `;

const generateBlogPage = () => {
  const content = `
            <div class="grid md:grid-cols-3 gap-8">
                ${generateBlogPostCard(
                  "Why Dehradun is the New Investment Hub",
                  "A look into the government initiatives and economic growth driving property value.",
                  "Oct 25, 2025",
                  PAGES.BLOG // Same page for simple simulation
                )}
                ${generateBlogPostCard(
                  "Living in a Pollution-Free Zone: The Health Benefits",
                  "Exploring the advantages of a pristine, Himalayan environment on quality of life.",
                  "Sep 10, 2025",
                  PAGES.BLOG
                )}
                ${generateBlogPostCard(
                  "Bespoke Luxury Trends in Uttarakhand",
                  "How Doon Anandam is setting a new benchmark for high-end residential projects.",
                  "Aug 15, 2025",
                  PAGES.AMENITIES // Navigate to Amenities
                )}
            </div>
            `;
  return generateSection(
    "Insights & Updates",
    "Stay informed on Dehradun's luxury real estate and lifestyle.",
    content
  );
};

// --- PAGE 6: REAL ESTATE PORTFOLIO PAGE ---
const generateProjectCard = (title, type, description) => `
            <div class="p-6 bg-white rounded-xl shadow-xl border-l-4 border-indigo-950 hover:shadow-2xl transition duration-300">
                <h3 class="text-2xl font-bold text-indigo-950 mb-2">${title}</h3>
                <p class="text-sm font-medium text-amber-600 mb-4">${type}</p>
                <p class="text-gray-600 mb-4">${description}</p>
                <a href="#" class="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium mt-2">
                    View Case Study
                    ${IconElement("building", "w-4 h-4 ml-1")}
                </a>
            </div>
        `;

const generatePortfolioPage = () => {
  const content = `
            <div class="max-w-4xl mx-auto">
                <p class="text-lg text-gray-600 mb-12 text-center">
                    Doon Anandam is just one example of our commitment to quality. Explore our legacy of successful real estate developments across the country.
                </p>
                <div class="grid md:grid-cols-2 gap-8">
                    ${generateProjectCard(
                      "The Serenity Towers",
                      "Luxury Residential (Mumbai)",
                      "A landmark high-rise development known for sustainable design, seismic resilience, and 360-degree views of the coastline."
                    )}
                    ${generateProjectCard(
                      "Nexus Commercial Hub",
                      "Commercial Office Space (Bangalore)",
                      "A state-of-the-art business park featuring flexible floor plates, ample parking, and LEED Gold certification, catering to tech giants."
                    )}
                    ${generateProjectCard(
                      "Green Acres Township",
                      "Mixed-Use / Integrated Township (Pune)",
                      "A massive 50-acre integrated township combining residential plots, retail high street, and dedicated educational facilities."
                    )}
                    ${generateProjectCard(
                      "Coastal Retreat Villas",
                      "Holiday Homes / Hospitality (Goa)",
                      "An exclusive collection of 20 high-end, professionally managed holiday villas with private pools and concierge services."
                    )}
                </div>
            </div>
            `;
  return generateSection(
    "Our Real Estate Portfolio",
    "A Legacy of Quality, Trust, and Timely Delivery.",
    content,
    "bg-white"
  );
};

// --- PAGE 7: LEAD GENERATION PAGE (INQUIRE NOW) ---

// Form submission handler (simulated)
let formStatus = null; // null, 'loading', 'success'

const attachInquireFormListener = () => {
  const form = document.getElementById("inquire-form");
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();

      formStatus = "loading";
      updateInquireFormUI();

      // Simulate API call delay (1.5 seconds)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      formStatus = "success";
      updateInquireFormUI(e.target);
    };
  }
};

const updateInquireFormUI = (formElement = null) => {
  const button = document.getElementById("submit-button");
  const statusDiv = document.getElementById("form-status-message");

  if (button) {
    button.disabled = formStatus === "loading";
    button.innerHTML =
      formStatus === "loading" ? "Submitting..." : "Request Private Viewing";
    button.className = button.className.replace(
      formStatus === "loading"
        ? "bg-amber-500 hover:bg-amber-600"
        : "bg-amber-300 cursor-not-allowed",
      formStatus === "loading"
        ? "bg-amber-300 cursor-not-allowed"
        : "bg-amber-500 hover:bg-amber-600"
    );
  }

  if (statusDiv) {
    if (formStatus === "success") {
      statusDiv.innerHTML = `
                            <div class="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center font-medium">
                                Thank you! We will be in touch shortly to schedule your consultation.
                            </div>
                        `;
      if (formElement) formElement.reset();
      formStatus = null; // Reset status after displaying message
    } else {
      statusDiv.innerHTML = "";
    }
  }
};

const generateInquirePage = () => {
  const content = `
            <div class="max-w-xl mx-auto p-8 rounded-xl shadow-2xl bg-white border-t-8 border-accent">
                <form id="inquire-form" class="space-y-6">
                    <div>
                        <label for="name" class="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="name" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" placeholder="Your Name" />
                    </div>
                    <div>
                        <label for="email" class="block text-sm font-medium text-gray-700">Email Address</label>
                        <input type="email" id="email" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" placeholder="you@example.com" />
                    </div>
                    <div>
                        <label for="phone" class="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="tel" id="phone" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" placeholder="+91-00000-00000" />
                    </div>
                    <div>
                        <label for="interest" class="block text-sm font-medium text-gray-700">Area of Interest</label>
                        <select id="interest" required class="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500">
                            <option value="">Select an option...</option>
                            <option value="2BHK">1 BHK</option>
                            <option value="3BHK">2 BHK</option>
                            <option value="Penthouse">4 BHK</option>
                            <option value="Investment">Investment Opportunity</option>
                        </select>
                    </div>
                    <button
                        id="submit-button"
                        type="submit"
                        class="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-lg font-medium text-indigo-950 transition duration-300 bg-amber-500 hover:bg-amber-600"
                    >
                        Request Private Viewing
                    </button>
                </form>
                <div id="form-status-message"></div>
            </div>
            `;
  return generateSection(
    "Schedule A Private Consultation",
    "Take the next step towards owning your bespoke retreat in Dehradun.",
    content
  );
};

// --- NEW FUNCTION: Generates the new footer ---
const generateFooter = () => {
  const footerContainer = document.getElementById("footer-container");
  if (!footerContainer) return;

  const disclaimerText =
    "M/s. Ametek Buildtech India Pvt. Ltd. has been duly approved with all legal rights as the Co-Developer for the project of Supertech Limited situated at Plot No.IT-13, 14 and 15 IT Park, SIDCUL, Dehradun, Uttarakhand as per the order dated 16.10.2024 of the Hon'ble NCLAT, Delhi in Company Appeal (AT) (Ins) 406/2022 having all the legal rights to the title and interest regarding the said Project including construction, development, marketing, selling of the units/flats in the said Project. Terms & Conditions Apply. All buildings, information, specifications, and images mentioned are tentative and subject to change as per the discretion of the company or directions from the concerned approving authorities. Images shown are for representation purposes only. 1 sq. mtr. = 10.764 sq. ft. | 1 sq. mtr. = 1.196 sq. yd. | 1 acre = 4840 sq. yd. or 4048 sq. mtr. Note: Details of approvals can be viewed at our corporate office.";

  const footerContent = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        
        <div>
          <h4 class="text-xs font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Registered Office
          </h4>
          <p class="leading-relaxed text-gray-400">
            Property No. 988, 4th Floor,<br />
            Taimoor Nagar, South Delhi,<br />
            New Delhi - 110065
          </p>
        </div>

        <div>
          <h4 class="text-xs font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Site Office
          </h4>
          <p class="leading-relaxed text-gray-400">
            Plot No.-IT-13, 14 & 15,<br />
            Khasra No.-174, IT Park, SIIDCUL, Dehradun
          </p>
          <p class="leading-relaxed text-gray-400 mt-4">
            <span class="font-semibold text-amber-500">RERA No.</span> - UKREP04250000635
          </p>
        </div>

        <div>
          <h4 class="text-xs font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Contact Us
          </h4>
          <p class="leading-relaxed text-gray-400">
            Phone: <a href="tel:+918800285720" class="hover:text-white transition duration-150">+91 88002 85720</a>
          </p>
        </div>

        <div>
          <h4 class="text-xs font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Quick Links
          </h4>
          <ul class="space-y-3">
            <li>
              <a href="#" class="leading-relaxed text-gray-400 hover:text-white transition duration-150">
                Download Brochure
              </a>
            </li>
            
            <li class="relative group">
              <a href="#" class="leading-relaxed text-gray-400 hover:text-white transition duration-150">
                Disclaimer
              </a>

              <div 
                class="absolute bottom-full right-0 mb-2 w-96 
                       bg-white rounded-lg shadow-2xl
                       opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                       transition-all duration-300 ease-in-out z-50">
                
                <div class="px-4 py-2 rounded-t-lg" style="background-color: #d1b48c;">
                  <h5 class="font-bold text-gray-900">Disclaimer</h5>
                </div>
                
                <div class.p-4">
                  <p class="text-xs text-gray-700 leading-normal">
                    ${disclaimerText}
                  </p>
                </div>
              </div>
            </li>
            </ul>
        </div>

      </div>

      <hr class="mt-12 mb-8 border-gray-700" />
      <p class="text-xs text-gray-500 text-center">
        &copy; <span id="current-year"></span> Doon Anandam. All Rights
        Reserved. Images are for representation purposes only.
      </Doon>
    </div>
  `;

  footerContainer.innerHTML = footerContent;
};

// --- HEADER FIX: This is the modified initialization code ---
document.addEventListener("DOMContentLoaded", () => {
  // Attaches click listener to hamburger button
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  if (mobileMenuButton) {
    mobileMenuButton.onclick = toggleMobileMenu;
  }

  // Builds the mobile nav menu
  generateMobileNav();

  // Builds the desktop nav
  generateHeaderNav();

  // Builds the footer
  generateFooter();

  // Sets the copyright year
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Loads the home page by default
  navigateTo(PAGES.HOME);

  // Renders all icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
});
