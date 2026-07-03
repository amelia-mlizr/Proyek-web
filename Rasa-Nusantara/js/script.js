/*
  Orchestrator utama Rasa Nusantara.
  Mengatur render UI, interaksi pengguna, timer, dan lightbox.
*/
(function () {
  const recipes = window.recipes;
  const categories = window.recipeCategories;
  let filtered = [...recipes];
  let heroIndex = 0;
  let heroTimer = null;
  let countdownTimer = null;
  let remainingSeconds = 600;

  const els = {
    heroSlider: document.getElementById("heroSlider"),
    categoryStrip: document.getElementById("categoryStrip"),
    featuredRecipe: document.getElementById("featuredRecipe"),
    statsPanel: document.getElementById("statsPanel"),
    recipeGrid: document.getElementById("recipeGrid"),
    resultCount: document.getElementById("resultCount"),
    popularList: document.getElementById("popularList"),
    newestList: document.getElementById("newestList"),
    favoriteGrid: document.getElementById("favoriteGrid"),
    recentList: document.getElementById("recentList"),
    galleryGrid: document.getElementById("galleryGrid"),
    videoGrid: document.getElementById("videoGrid"),
    shoppingList: document.getElementById("shoppingList"),
    timerDisplay: document.getElementById("timerDisplay"),
    toast: document.getElementById("toast"),
    globalSearch: document.getElementById("globalSearch"),
    lightbox: document.getElementById("lightbox"),
    lightboxImage: document.getElementById("lightboxImage")
  };

  /* Menampilkan notifikasi toast singkat. */
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    setTimeout(() => els.toast.classList.remove("show"), 2800);
  }

  /* Mengembalikan resep berdasarkan id. */
  function getRecipe(id) {
    return recipes.find((r) => r.id === id);
  }

  /* Variabel CSS / fallback gradient untuk area foto. */
  function artStyle(recipe) {
    return ImageHelper.artStyle(recipe);
  }

  /* HTML kartu resep untuk grid. */
  function cardHTML(recipe) {
    const fav = FavoriteStore.isFavorite(recipe.id);
    return `
      <article class="recipe-card" data-id="${recipe.id}">
        <div class="food-art" style="${artStyle(recipe)}">
          ${ImageHelper.recipeImg(recipe)}
          <strong>${recipe.nama}</strong>
        </div>
        <div class="card-body">
          <h3>${recipe.nama}</h3>
          <div class="meta-row">
            <span class="pill">${recipe.provinsi}</span>
            <span class="pill">${recipe.kategori}</span>
          </div>
          <div class="meta-row">
            <span>★ ${recipe.rating}</span>
            <span>⏱ ${recipe.totalWaktu}</span>
          </div>
          <div class="card-actions">
            <button class="favorite-btn ${fav ? "active" : ""}" data-fav="${recipe.id}" type="button" aria-label="Favorit">♥</button>
            <button class="detail-btn" data-open="${recipe.id}" type="button">Detail</button>
          </div>
        </div>
      </article>`;
  }

  /* HTML item kompak untuk list populer/terbaru. */
  function compactHTML(recipe) {
    return `
      <article class="compact-item" data-open="${recipe.id}">
        <div class="compact-thumb" style="${artStyle(recipe)}">${ImageHelper.recipeImg(recipe, "recipe-photo recipe-photo--thumb")}</div>
        <div>
          <strong>${recipe.nama}</strong>
          <p>${recipe.provinsi} · ${recipe.kategori}</p>
        </div>
        <span class="pill">★ ${recipe.rating}</span>
      </article>`;
  }

  /* Render hero slider otomatis dari resep rating tertinggi. */
  function renderHero() {
    const slides = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 5);
    els.heroSlider.innerHTML = slides
      .map(
        (r, i) =>
          `<div class="hero-slide ${i === 0 ? "active" : ""}" style="${artStyle(r)}" data-hero="${i}">${ImageHelper.recipeImg(r, "recipe-photo recipe-photo--hero")}</div>`
      )
      .join("");

    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      heroIndex = (heroIndex + 1) % slides.length;
      els.heroSlider.querySelectorAll(".hero-slide").forEach((slide, i) => {
        slide.classList.toggle("active", i === heroIndex);
      });
    }, 5000);
  }

  /* Render strip kategori cepat. */
  function renderCategories() {
    els.categoryStrip.innerHTML = categories
      .map((cat) => {
        const count = recipes.filter((r) => r.kategori === cat).length;
        return `<button class="category-chip" data-cat="${cat}" type="button">${cat}<span>${count} resep</span></button>`;
      })
      .join("");
  }

  /* Render featured recipe dan statistik. */
  function renderFeatured() {
    const featured = [...recipes].sort((a, b) => b.rating - a.rating)[0];
    const provinces = new Set(recipes.map((r) => r.provinsi)).size;

    els.featuredRecipe.innerHTML = `
      <div class="feature-card floating" style="${artStyle(featured)}" data-open="${featured.id}">
        ${ImageHelper.recipeImg(featured, "recipe-photo recipe-photo--feature")}
        <div>
          <p class="eyebrow">Featured Recipe</p>
          <h3>${featured.nama}</h3>
          <p>${featured.deskripsi.slice(0, 120)}…</p>
          <button class="primary-action" data-open="${featured.id}" type="button">Lihat Resep</button>
        </div>
      </div>`;

    els.statsPanel.innerHTML = `
      <div class="stat-item"><strong>${recipes.length}</strong>Resep</div>
      <div class="stat-item"><strong>${provinces}</strong>Provinsi</div>
      <div class="stat-item"><strong>${categories.length}</strong>Kategori</div>
      <div class="stat-item"><strong>4.7</strong>Rating Rata-rata</div>`;
  }

  /* Perbarui grid resep utama. */
  function renderGrid() {
    els.recipeGrid.innerHTML = filtered.length
      ? filtered.map(cardHTML).join("")
      : `<p class="empty-state">Tidak ada resep yang cocok. Coba ubah filter atau kata kunci.</p>`;
    els.resultCount.textContent = `${filtered.length} resep ditemukan`;
  }

  /* Render list populer dan terbaru. */
  function renderSideLists() {
    const popular = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 6);
    const newest = [...recipes].slice(-6).reverse();
    els.popularList.innerHTML = popular.map(compactHTML).join("");
    els.newestList.innerHTML = newest.map(compactHTML).join("");
  }

  /* Render favorit dan recently viewed dari localStorage. */
  function renderFavorites() {
    const favIds = FavoriteStore.getFavorites();
    const favRecipes = favIds.map(getRecipe).filter(Boolean);
    els.favoriteGrid.innerHTML = favRecipes.length
      ? favRecipes.map(cardHTML).join("")
      : `<p class="empty-state">Belum ada favorit. Klik ♥ pada kartu resep.</p>`;

    const recentIds = FavoriteStore.getRecent();
    const recentRecipes = recentIds.map(getRecipe).filter(Boolean);
    els.recentList.innerHTML = recentRecipes.length
      ? recentRecipes.map(compactHTML).join("")
      : `<p class="empty-state">Belum ada riwayat. Buka detail resep untuk melihatnya di sini.</p>`;
  }

  /* Render galeri foto placeholder. */
  function renderGallery() {
    const items = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 12);
    els.galleryGrid.innerHTML = items
      .map(
        (r) =>
          `<button class="gallery-item" type="button" data-gallery="${r.id}" style="${artStyle(r)}">${ImageHelper.recipeImg(r, "recipe-photo recipe-photo--gallery")}<strong>${r.nama}</strong></button>`
      )
      .join("");
  }

  /* Render grid video placeholder. */
  function renderVideos() {
    const items = recipes.filter((r) => r.waktuMemasakMenit <= 60).slice(0, 8);
    els.videoGrid.innerHTML = items
      .map(
        (r) =>
          `<button class="video-thumb" type="button" data-open="${r.id}" style="${artStyle(r)}">${ImageHelper.recipeImg(r, "recipe-photo recipe-photo--video")}<strong>${r.nama}</strong></button>`
      )
      .join("");
  }

  /* Render daftar belanja dari localStorage. */
  function renderShopping() {
    const items = FavoriteStore.getShopping();
    els.shoppingList.innerHTML = items.length
      ? items
          .map(
            (item) =>
              `<label class="${item.done ? "done" : ""}"><input type="checkbox" data-shop-global="${item.text}" ${item.done ? "checked" : ""}> ${item.text}</label>`
          )
          .join("")
      : `<p class="empty-state">Buka detail resep — bahan otomatis masuk daftar belanja.</p>`;
  }

  /* Format detik ke HH:MM:SS untuk timer. */
  function formatTime(seconds) {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  /* Perbarui tampilan countdown timer. */
  function updateTimerDisplay() {
    els.timerDisplay.textContent = formatTime(remainingSeconds);
  }

  /* Terapkan pencarian dan filter lalu render ulang grid. */
  function applyAndRender() {
    const query = els.globalSearch?.value || "";
    filtered = applyFilters(searchRecipes(query, recipes), getActiveFilters());
    renderGrid();
  }

  /* Delegasi klik untuk seluruh interaksi resep. */
  function bindDelegatedClicks() {
    document.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        const active = FavoriteStore.toggleFavorite(favBtn.dataset.fav);
        favBtn.classList.toggle("active", active);
        showToast(active ? "Ditambahkan ke favorit" : "Dihapus dari favorit");
        renderFavorites();
        return;
      }

      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        const recipe = getRecipe(openBtn.dataset.open);
        if (recipe) window.openRecipeModal(recipe);
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        document.getElementById("categoryFilter").value = catBtn.dataset.cat;
        document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
        applyAndRender();
        return;
      }

      const galleryBtn = e.target.closest("[data-gallery]");
      if (galleryBtn) {
        const recipe = getRecipe(galleryBtn.dataset.gallery);
        if (recipe) {
          els.lightboxImage.innerHTML = `<div class="lightbox-frame">${ImageHelper.recipeImg(recipe, "recipe-photo recipe-photo--lightbox")}</div>`;
          els.lightbox.classList.add("open");
        }
        return;
      }

      const shopCb = e.target.closest("[data-shop-global]");
      if (shopCb) {
        FavoriteStore.toggleShoppingItem(shopCb.dataset.shopGlobal);
        renderShopping();
      }
    });
  }

  /* Inisialisasi semua fitur saat DOM siap. */
  function init() {
    populateFilterOptions(recipes, categories);
    renderHero();
    renderCategories();
    renderFeatured();
    renderSideLists();
    renderFavorites();
    renderGallery();
    renderVideos();
    renderShopping();
    updateTimerDisplay();
    applyAndRender();
    bindDelegatedClicks();

    initSearch(els.globalSearch, applyAndRender);

    ["provinceFilter", "categoryFilter", "difficultyFilter", "timeFilter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", applyAndRender);
    });

    document.getElementById("resetFilters")?.addEventListener("click", () => {
      document.getElementById("provinceFilter").value = "";
      document.getElementById("categoryFilter").value = "";
      document.getElementById("difficultyFilter").value = "";
      document.getElementById("timeFilter").value = "";
      els.globalSearch.value = "";
      applyAndRender();
    });

    document.getElementById("heroSearch")?.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("recipes").scrollIntoView({ behavior: "smooth" });
      applyAndRender();
    });

    document.getElementById("randomRecipeBtn")?.addEventListener("click", () => {
      const random = recipes[Math.floor(Math.random() * recipes.length)];
      window.openRecipeModal(random);
      showToast(`Hari ini masak: ${random.nama}!`);
    });

    document.getElementById("clearShopping")?.addEventListener("click", () => {
      FavoriteStore.clearShopping();
      renderShopping();
      showToast("Daftar belanja dibersihkan");
    });

    document.getElementById("startTimer")?.addEventListener("click", () => {
      if (countdownTimer) return;
      countdownTimer = setInterval(() => {
        if (remainingSeconds <= 0) {
          clearInterval(countdownTimer);
          countdownTimer = null;
          showToast("Timer selesai! Makanan siap disajikan.");
          return;
        }
        remainingSeconds -= 1;
        updateTimerDisplay();
      }, 1000);
    });

    document.getElementById("pauseTimer")?.addEventListener("click", () => {
      clearInterval(countdownTimer);
      countdownTimer = null;
    });

    document.getElementById("resetTimer")?.addEventListener("click", () => {
      clearInterval(countdownTimer);
      countdownTimer = null;
      const mins = Number(document.getElementById("timerMinutes").value) || 10;
      remainingSeconds = mins * 60;
      updateTimerDisplay();
    });

    document.getElementById("timerMinutes")?.addEventListener("change", (e) => {
      if (!countdownTimer) {
        remainingSeconds = (Number(e.target.value) || 10) * 60;
        updateTimerDisplay();
      }
    });

    document.getElementById("lightboxClose")?.addEventListener("click", () => {
      els.lightbox.classList.remove("open");
    });

    els.lightbox?.addEventListener("click", (e) => {
      if (e.target === els.lightbox) els.lightbox.classList.remove("open");
    });

    document.getElementById("navToggle")?.addEventListener("click", () => {
      document.getElementById("mainNav").classList.toggle("open");
    });

    document.getElementById("contact")?.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Pesan terkirim (simulasi). Terima kasih!");
      e.target.reset();
    });

    document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Berlangganan newsletter berhasil (simulasi).");
      e.target.reset();
    });

    window.addEventListener("shopping-updated", renderShopping);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
