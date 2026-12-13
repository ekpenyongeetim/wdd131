// ==========================================
// FESTAFRIQUE MAIN JAVASCRIPT
// Works on index.html and festivals.html
// ==========================================

// ==========================================
// SHARED WEBSITE FUNCTIONALITY
// ==========================================

// Update the copyright year on both pages
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Mobile navigation
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  // Close navigation when a link is selected
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// ==========================================
// FESTIVAL DIRECTORY FUNCTIONALITY
// Only runs on festivals.html
// ==========================================

const festivalGrid = document.querySelector("#festival-grid");

if (festivalGrid) {
  // Select directory elements
  const searchInput = document.querySelector("#search-input");
  const countryFilter = document.querySelector("#country-filter");
  const categoryFilter = document.querySelector("#category-filter");
  const resetButton = document.querySelector("#reset-filters");
  const resultsCount = document.querySelector("#results-count");
  const noResults = document.querySelector("#no-results");

  const festivalDialog = document.querySelector("#festival-dialog");
  const modalContent = document.querySelector("#modal-content");
  const modalClose = document.querySelector("#modal-close");

  // Store filtered festival results
  let filteredFestivals = [...festivals];

  // Populate the country filter
  function populateCountryFilter() {
    const countries = [
      ...new Set(festivals.map((festival) => festival.country)),
    ].sort();

    countries.forEach((country) => {
      const option = document.createElement("option");

      option.value = country;
      option.textContent = country;

      countryFilter.appendChild(option);
    });
  }

  // Display festival cards
  function displayFestivals(festivalList) {
    festivalGrid.innerHTML = "";

    festivalList.forEach((festival) => {
      const card = document.createElement("article");

      card.classList.add("festival-card");

      card.innerHTML = `
        <img
          src="${festival.image}"
          alt="${festival.name} festival"
          loading="lazy"
          width="400"
          height="220"
        >

        <div class="festival-card-content">

          <span class="festival-category">
            ${festival.category}
          </span>

          <h3>${festival.name}</h3>

          <p class="festival-location">
            📍 ${festival.location}
          </p>

          <p class="festival-description">
            ${festival.description}
          </p>

          <button
            class="details-button"
            data-id="${festival.id}"
            type="button"
          >
            Discover More →
          </button>

        </div>
      `;

      festivalGrid.appendChild(card);
    });

    // Update the result count
    resultsCount.textContent = `Showing ${festivalList.length} festival${festivalList.length === 1 ? "" : "s"}`;

    // Show or hide the no-results message
    if (festivalList.length === 0) {
      noResults.classList.remove("hidden");
    } else {
      noResults.classList.add("hidden");
    }
  }

  // Search and filter festivals
  function filterFestivals() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const selectedCountry = countryFilter.value;

    const selectedCategory = categoryFilter.value;

    filteredFestivals = festivals.filter((festival) => {
      const matchesSearch =
        festival.name.toLowerCase().includes(searchTerm) ||
        festival.country.toLowerCase().includes(searchTerm) ||
        festival.location.toLowerCase().includes(searchTerm);

      const matchesCountry =
        selectedCountry === "all" || festival.country === selectedCountry;

      const matchesCategory =
        selectedCategory === "all" || festival.category === selectedCategory;

      return matchesSearch && matchesCountry && matchesCategory;
    });

    displayFestivals(filteredFestivals);
  }

  // Reset all filters
  function resetFilters() {
    searchInput.value = "";

    countryFilter.value = "all";

    categoryFilter.value = "all";

    filteredFestivals = [...festivals];

    displayFestivals(filteredFestivals);
  }

  // Display festival details
  function showFestivalDetails(festivalId) {
    const festival = festivals.find((item) => item.id === Number(festivalId));

    if (!festival) {
      return;
    }

    // Generate festival highlights
    const highlights = festival.highlights
      .map((highlight) => `<li>${highlight}</li>`)
      .join("");

    // Populate modal content
    modalContent.innerHTML = `

      <img
        class="modal-image"
        src="${festival.image}"
        alt="${festival.name}"
      >

      <div class="modal-body">

        <span class="festival-category">
          ${festival.category}
        </span>

        <h2>${festival.name}</h2>

        <p>
          <strong>Country:</strong> ${festival.country}
        </p>

        <p>
          <strong>Location:</strong> ${festival.location}
        </p>

        <p>
          <strong>Usual period:</strong> ${festival.period}
        </p>

        <p>${festival.description}</p>

        <h3>Festival Highlights</h3>

        <ul>
          ${highlights}
        </ul>

      </div>

    `;

    festivalDialog.showModal();
  }

  // Listen for clicks on festival detail buttons
  festivalGrid.addEventListener("click", (event) => {
    const detailsButton = event.target.closest(".details-button");

    if (detailsButton) {
      showFestivalDetails(detailsButton.dataset.id);
    }
  });

  // Search and filter event listeners
  searchInput.addEventListener("input", filterFestivals);

  countryFilter.addEventListener("change", filterFestivals);

  categoryFilter.addEventListener("change", filterFestivals);

  resetButton.addEventListener("click", resetFilters);

  // Close festival details modal
  modalClose.addEventListener("click", () => {
    festivalDialog.close();
  });

  // Close modal when clicking outside its content
  festivalDialog.addEventListener("click", (event) => {
    if (event.target === festivalDialog) {
      festivalDialog.close();
    }
  });

  // Initialize the country filter first
  populateCountryFilter();

  // Read country from homepage destination links
  const urlParameters = new URLSearchParams(window.location.search);

  const countryFromURL = urlParameters.get("country");

  // Apply country filter if a destination was selected
  if (countryFromURL) {
    const matchingCountry = [...countryFilter.options].some(
      (option) => option.value === countryFromURL,
    );

    if (matchingCountry) {
      countryFilter.value = countryFromURL;
    }
  }

  // Display initial festival results
  filterFestivals();
}
