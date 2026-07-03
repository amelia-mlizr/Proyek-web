/*
  Helper gambar resep.
  Prioritas: file .jpg/.png asli → fallback .svg placeholder → gradient CSS.
  Ganti foto cukup simpan file dengan nama yang sama di assets/images/.
*/
(function () {
  /* Mengembalikan atribut onerror untuk fallback ke SVG. */
  function onErrorFallback(fallbackSrc) {
    return `this.onerror=null;this.src='${fallbackSrc}'`;
  }

  /* Tag img siap pakai dengan fallback otomatis. */
  function recipeImg(recipe, className = "recipe-photo") {
    const g = recipe.gambar;
    return `<img class="${className}" src="${g.src}" alt="${g.alt}" loading="lazy" onerror="${onErrorFallback(g.fallback)}">`;
  }

  /* Tag img untuk slot galeri (utama, -2, -3). */
  function galleryImg(recipe, index, className = "gallery-photo") {
    const g = recipe.gambar;
    const src = g.gallery[index] || g.src;
    const fallback = g.galleryFallback[index] || g.fallback;
    return `<img class="${className}" src="${src}" alt="${g.alt} — foto ${index + 1}" loading="lazy" onerror="${onErrorFallback(fallback)}">`;
  }

  /* Variabel CSS untuk elemen yang masih memakai background-image. */
  function artStyle(recipe) {
    const g = recipe.gambar;
    return `--art:url('${g.fallback}'), ${g.style}`;
  }

  window.ImageHelper = { recipeImg, galleryImg, artStyle, onErrorFallback };
})();
