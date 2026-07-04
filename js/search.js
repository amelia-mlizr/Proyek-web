/*
  Modul pencarian realtime berdasarkan nama, provinsi, daerah, dan kategori.
*/
(function () {
  /* Memfilter daftar resep sesuai kata kunci pencarian. */
  window.searchRecipes = function searchRecipes(query, list) {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (recipe) =>
        recipe.kataKunci.includes(q) ||
        recipe.nama.toLowerCase().includes(q) ||
        recipe.provinsi.toLowerCase().includes(q) ||
        recipe.daerahAsal.toLowerCase().includes(q) ||
        recipe.kategori.toLowerCase().includes(q)
    );
  };

  /* Menghubungkan input pencarian dengan callback perubahan. */
  window.initSearch = function initSearch(input, onChange) {
    if (!input) return;
    input.addEventListener("input", () => onChange(input.value));
  };
})();
