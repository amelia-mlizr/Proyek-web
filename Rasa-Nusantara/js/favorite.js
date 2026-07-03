/*
  Modul penyimpanan favorit, recently viewed, dan shopping list.
  Semua data disimpan di localStorage browser.
*/
(function () {
  const KEYS = {
    favorites: "rn_favorites",
    recent: "rn_recent",
    shopping: "rn_shopping"
  };

  /* Membaca data JSON dari localStorage dengan fallback array kosong. */
  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  }

  /* Menyimpan data ke localStorage sebagai JSON. */
  function write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  window.FavoriteStore = {
    getFavorites() {
      return read(KEYS.favorites);
    },

    isFavorite(id) {
      return read(KEYS.favorites).includes(id);
    },

    toggleFavorite(id) {
      const list = read(KEYS.favorites);
      const index = list.indexOf(id);
      if (index === -1) list.push(id);
      else list.splice(index, 1);
      write(KEYS.favorites, list);
      return list.includes(id);
    },

    getRecent() {
      return read(KEYS.recent);
    },

    addRecent(id) {
      let list = read(KEYS.recent).filter((item) => item !== id);
      list.unshift(id);
      write(KEYS.recent, list.slice(0, 8));
    },

    getShopping() {
      return read(KEYS.shopping);
    },

    addIngredients(recipe) {
      const list = read(KEYS.shopping);
      recipe.bahan.forEach((b) => {
        const text = `${b.qty} ${b.unit} ${b.name}`;
        if (!list.some((item) => item.text === text)) {
          list.push({ text, done: false, recipeId: recipe.id });
        }
      });
      write(KEYS.shopping, list);
    },

    toggleShoppingItem(text) {
      const list = read(KEYS.shopping);
      const item = list.find((entry) => entry.text === text);
      if (item) item.done = !item.done;
      write(KEYS.shopping, list);
      return list;
    },

    clearShopping() {
      write(KEYS.shopping, []);
    }
  };
})();
