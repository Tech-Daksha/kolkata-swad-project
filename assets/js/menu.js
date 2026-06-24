/* -------------------------------------------------------------
   KOLKATA SWAD - MENU PAGE JAVASCRIPT (menu.js)
   Features: Real-time Search, Category Filtering, Favorites
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initMenuFilters();
  initSearch();
  initFavorites();
});

// 1. Menu Filters (Category Navigation & Chips)
function initMenuFilters() {
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.menu-card, .beverage-card');
  const categories = document.querySelectorAll('.menu-category-section');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Toggle active states on chips
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const filterVal = chip.getAttribute('data-filter');

      cards.forEach(card => {
        const cardTags = card.getAttribute('data-tags') || '';
        const searchMatch = card.classList.contains('search-hidden') === false;

        // Determine if card matches filter selection
        let filterMatch = false;
        if (filterVal === 'all') {
          filterMatch = true;
        } else {
          // split tags and check if tag matches filterVal
          const tagsArray = cardTags.split(',').map(tag => tag.trim().toLowerCase());
          filterMatch = tagsArray.includes(filterVal.toLowerCase());
        }

        if (filterMatch) {
          card.classList.remove('filter-hidden');
          if (searchMatch) {
            animateShowCard(card);
          }
        } else {
          card.classList.add('filter-hidden');
          animateHideCard(card);
        }
      });

      // Show/Hide whole categories on menu page if no elements are visible inside them
      categories.forEach(category => {
        const visibleCards = category.querySelectorAll('.menu-card:not(.filter-hidden):not(.search-hidden), .beverage-card:not(.filter-hidden):not(.search-hidden)');
        if (visibleCards.length === 0) {
          category.style.display = 'none';
        } else {
          category.style.display = 'block';
        }
      });
    });
  });
}

// 2. Real-time Search Filter
function initSearch() {
  const searchInput = document.querySelector('.menu-search-input');
  const cards = document.querySelectorAll('.menu-card, .beverage-card');
  const categories = document.querySelectorAll('.menu-category-section');

  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();

    cards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const description = card.querySelector('p').textContent.toLowerCase();
      const filterMatch = card.classList.contains('filter-hidden') === false;

      const queryMatch = title.includes(query) || description.includes(query);

      if (queryMatch) {
        card.classList.remove('search-hidden');
        if (filterMatch) {
          animateShowCard(card);
        }
      } else {
        card.classList.add('search-hidden');
        animateHideCard(card);
      }
    });

    // Show/Hide whole categories if search leaves them empty
    categories.forEach(category => {
      const visibleCards = category.querySelectorAll('.menu-card:not(.filter-hidden):not(.search-hidden), .beverage-card:not(.filter-hidden):not(.search-hidden)');
      if (visibleCards.length === 0) {
        category.style.display = 'none';
      } else {
        category.style.display = 'block';
      }
    });
  });
}

// Helper Animations for show/hide
function animateShowCard(card) {
  card.style.display = card.tagName.toLowerCase() === 'div' ? 'flex' : 'block';
  // If it's a beverage card, keep it block display
  if (card.classList.contains('beverage-card')) {
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
  }
  
  setTimeout(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 50);
}

function animateHideCard(card) {
  card.style.opacity = '0';
  card.style.transform = 'translateY(15px)';
  setTimeout(() => {
    card.style.display = 'none';
  }, 300);
}

// 3. Toggle Favorites with Local Storage Persistence
function initFavorites() {
  const heartButtons = document.querySelectorAll('.heart-btn');
  
  // Load favorites from local storage
  let favorites = JSON.parse(localStorage.getItem('ks_favorites') || '[]');

  heartButtons.forEach(btn => {
    const dishName = btn.getAttribute('data-dish');
    
    // Check if current dish is already favorite
    if (favorites.includes(dishName)) {
      btn.classList.add('active');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-heart';
      }
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');

      if (btn.classList.contains('active')) {
        if (icon) icon.className = 'fa-solid fa-heart';
        if (!favorites.includes(dishName)) {
          favorites.push(dishName);
        }
      } else {
        if (icon) icon.className = 'fa-regular fa-heart';
        favorites = favorites.filter(fav => fav !== dishName);
      }

      // Save updated list
      localStorage.setItem('ks_favorites', JSON.stringify(favorites));
    });
  });
}
