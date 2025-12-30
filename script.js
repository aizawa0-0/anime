// Находим все карусели и кнопки
const catalogWrappers = document.querySelectorAll('.catalog_wrapper');

catalogWrappers.forEach(wrapper => {
    const leftBtn = wrapper.querySelector('.scroll_btn.left');
    const rightBtn = wrapper.querySelector('.scroll_btn.right');
    const boxCatalog = wrapper.querySelector('.box_catalog');

    leftBtn.addEventListener('click', () => {
        boxCatalog.scrollBy({ left: -400, behavior: 'smooth' }); // можно менять скорость
    });

    rightBtn.addEventListener('click', () => {
        boxCatalog.scrollBy({ left: 400, behavior: 'smooth' });
    });
});

const input = document.querySelector(".search");
const hero = document.querySelector(".hero");
const catalogs = document.querySelectorAll(".catalog");
const cards = document.querySelectorAll(".block_catalog");
const searchBtn = document.querySelector(".search-btn");

if (input && hero && catalogs && cards && searchBtn) {
// По Enter
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchAnime();
    }
});

// По клику
searchBtn.addEventListener("click", () => {
    searchAnime();
});

function searchAnime() {
    const value = input.value.toLowerCase().trim();
    let found = false;

    // прячем hero
    hero.style.display = value ? "none" : "flex";

    cards.forEach(card => {
        const title = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // если ничего не найдено
    catalogs.forEach(cat => {
        cat.style.display = found ? "block" : "none";
    });

    showNotFound(!found && value);
    function showNotFound(show) {
    document.getElementById("notFound").style.display = show ? "block" : "none";
    searchButton.addEventListener("click", performSearch);

} }
};

document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");

  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      burger.classList.toggle("active");
    });
  }
});
