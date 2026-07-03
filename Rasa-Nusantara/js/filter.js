/*
  Modul filter resep berdasarkan provinsi, kategori, kesulitan, dan waktu memasak.
*/
(function () {
  /* Menggabungkan semua filter aktif ke satu daftar resep. */
  window.applyFilters = function applyFilters(list, filters) {
    return list.filter((recipe) => {
      if (filters.province && recipe.provinsi !== filters.province) return false;
      if (filters.category && recipe.kategori !== filters.category) return false;
      if (filters.difficulty && recipe.tingkatKesulitan !== filters.difficulty) return false;
      if (filters.maxTime && recipe.waktuMemasakMenit > Number(filters.maxTime)) return false;
      return true;
    });
  };

  /* Mengisi opsi dropdown filter dari data resep. */
  window.populateFilterOptions = function populateFilterOptions(recipes, categories) {
    const provinces = [...new Set(recipes.map((r) => r.provinsi))].sort();
    const difficulties = [...new Set(recipes.map((r) => r.tingkatKesulitan))];

    const provinceSelect = document.getElementById("provinceFilter");
    const categorySelect = document.getElementById("categoryFilter");
    const difficultySelect = document.getElementById("difficultyFilter");

    provinces.forEach((p) => {
      provinceSelect.insertAdjacentHTML("beforeend", `<option value="${p}">${p}</option>`);
    });

    categories.forEach((c) => {
      categorySelect.insertAdjacentHTML("beforeend", `<option value="${c}">${c}</option>`);
    });

    difficulties.forEach((d) => {
      difficultySelect.insertAdjacentHTML("beforeend", `<option value="${d}">${d}</option>`);
    });
  };

  /* Membaca nilai filter dari form toolbar. */
  window.getActiveFilters = function getActiveFilters() {
    return {
      province: document.getElementById("provinceFilter")?.value || "",
      category: document.getElementById("categoryFilter")?.value || "",
      difficulty: document.getElementById("difficultyFilter")?.value || "",
      maxTime: document.getElementById("timeFilter")?.value || ""
    };
  };
})();
