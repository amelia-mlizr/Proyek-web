/*
  Modul modal fullscreen untuk detail resep, kalkulator porsi, dan resep terkait.
*/
(function () {
  const modal = document.getElementById("recipeModal");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalClose");

  let currentRecipe = null;
  let currentServings = 4;

  /* Menghitung ulang jumlah bahan sesuai porsi. */
  function scaleQty(qty, baseServings, targetServings) {
    return Math.round((qty * targetServings / baseServings) * 10) / 10;
  }

  /* Format string bahan untuk shopping list. */
  function ingredientText(b, servings) {
    const qty = scaleQty(b.qty, currentRecipe.porsi, servings);
    return `${qty} ${b.unit} ${b.name}`;
  }

  /* Mencari resep terkait berdasarkan provinsi atau kategori. */
  function getRelated(recipe) {
    return window.recipes
      .filter(
        (r) =>
          r.id !== recipe.id &&
          (r.provinsi === recipe.provinsi || r.kategori === recipe.kategori)
      )
      .slice(0, 4);
  }

  /* Merender isi modal detail resep. */
  async function renderModal() {
    console.log(currentRecipe);

    const r = currentRecipe;
    const related = getRelated(r);
    const shopping = FavoriteStore.getShopping();
    const videoId = await window.searchYoutubeVideo(`${r.nama} resep Indonesia`);

    modalBody.innerHTML = `
      <header class="modal-hero" style="${ImageHelper.artStyle(r)}">
        ${ImageHelper.recipeImg(r, "recipe-photo recipe-photo--modal")}
        <div class="modal-hero-copy">
          <p class="eyebrow">${r.daerahAsal} · ${r.provinsi}</p>
          <h2>${r.nama}</h2>
          <p>★ ${r.rating} · ${r.totalWaktu} · ${r.tingkatKesulitan}</p>
        </div>
      </header>
      <div class="modal-grid">
        <section class="modal-panel">
          <h3>Deskripsi</h3>
          <p>${r.deskripsi}</p>
          <h3>Sejarah</h3>
          <p>${r.sejarahSingkat}</p>
          <div class="modal-gallery">
            ${ImageHelper.galleryImg(r, 0)}
            ${ImageHelper.galleryImg(r, 1)}
            ${ImageHelper.galleryImg(r, 2)}
          </div>
          <div class="placeholder-video">
  ${
    videoId
      ? `
      <iframe
        width="100%"
        height="350"
        src="https://www.youtube.com/embed/${videoId}"
        title="${r.nama}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
      `
      : `<p>Video tidak ditemukan.</p>`
  }
</div>s
          <div class="meta-row">
            <span class="pill">${r.kategori}</span>
            <span class="pill">Prep: ${r.waktuPersiapan}</span>
            <span class="pill">Cook: ${r.waktuMemasak}</span>
          </div>
          <h3>Bahan-bahan</h3>
          <div class="serving-control">
            <label for="servingInput">Porsi:</label>
            <input id="servingInput" type="number" min="1" max="20" value="${currentServings}">
          </div>
          <ul class="ingredient-list">
            ${r.bahan
              .map((b) => {
                const shopKey = `${b.qty} ${b.unit} ${b.name}`;
                const displayText = ingredientText(b, currentServings);
                const checked = shopping.find((s) => s.text === shopKey)?.done;
                return `<li><label><input type="checkbox" data-shop="${shopKey}" ${checked ? "checked" : ""}> ${displayText}</label></li>`;
              })
              .join("")}
          </ul>
        </section>
        <aside class="modal-stack">
          <div class="modal-panel">
            <h3>Informasi Gizi (per porsi)</h3>
            <div class="nutrition-grid">
              <div><strong>${r.kalori}</strong><br>Kalori</div>
              <div><strong>${r.protein}g</strong><br>Protein</div>
              <div><strong>${r.lemak}g</strong><br>Lemak</div>
              <div><strong>${r.karbohidrat}g</strong><br>Karbohidrat</div>
            </div>
          </div>
          <div class="modal-panel">
            <h3>Langkah Memasak</h3>
            <ol class="step-list">${r.langkahMemasak.map((s) => `<li>${s}</li>`).join("")}</ol>
          </div>
          <div class="modal-panel">
            <h3>Tips Memasak</h3>
            <ul class="tips-list">${r.tipsMemasak.map((t) => `<li>${t}</li>`).join("")}</ul>
          </div>
          <div class="modal-panel">
            <h3>Resep Terkait</h3>
            <div class="related-grid">
              ${related.map((item) => `<button type="button" data-related="${item.id}">${item.nama}</button>`).join("")}
            </div>
          </div>
        </aside>
      </div>`;

    document.getElementById("servingInput")?.addEventListener("input", (e) => {
      currentServings = Math.max(1, Number(e.target.value) || 1);
      renderModal();
    });

    modalBody.querySelectorAll("[data-shop]").forEach((cb) => {
      cb.addEventListener("change", () => {
        FavoriteStore.toggleShoppingItem(cb.dataset.shop);
        window.dispatchEvent(new CustomEvent("shopping-updated"));
      });
    });

    modalBody.querySelectorAll("[data-related]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = window.recipes.find((item) => item.id === btn.dataset.related);
        if (next) window.openRecipeModal(next);
      });
    });
  }

  /* Membuka modal dan mencatat recently viewed. */
window.openRecipeModal = async function openRecipeModal(recipe) {
  console.log("Modal dibuka", recipe);

  currentRecipe = recipe;
  currentServings = recipe.porsi;
  FavoriteStore.addRecent(recipe.id);
  FavoriteStore.addIngredients(recipe);
  window.dispatchEvent(new CustomEvent("shopping-updated"));

  await renderModal();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

  /* Menutup modal detail resep. */
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
})();
