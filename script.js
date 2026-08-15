const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const catalogProducts = [
  {
    id: 1,
    name: 'Velvet Charm Tote',
    category: 'women',
    badge: 'Bestseller',
    price: 3299,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    description: 'Structured elegance with soft texture and roomy comfort for everyday outings.',
    type: 'bag'
  },
  {
    id: 2,
    name: 'Moonstone Ring',
    category: 'women',
    badge: 'New',
    price: 1899,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description: 'Minimal but eye-catching, designed to brighten festive and office looks alike.',
    type: 'jewelry'
  },
  {
    id: 3,
    name: 'Silk Layer Scarf',
    category: 'unisex',
    badge: 'Gift ready',
    price: 1499,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    description: 'Textured silk layering that adds graceful movement and premium warmth.',
    type: 'scarf'
  },
  {
    id: 4,
    name: 'Classic Timepiece',
    category: 'men',
    badge: 'Premium',
    price: 4499,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    description: 'Clean design and premium finish for gifting, office wear, and everyday polish.',
    type: 'watch'
  },
  {
    id: 5,
    name: 'Pearl Drop Set',
    category: 'women',
    badge: 'Limited',
    price: 2599,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description: 'Soft, luminous pearl details designed to elevate festive looks instantly.',
    type: 'gift'
  },
  {
    id: 6,
    name: 'Golden Charm Bracelet',
    category: 'unisex',
    badge: 'Hot deal',
    price: 2199,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    description: 'A delicate layering staple with warm gold tones and graceful finishing.',
    type: 'jewelry'
  },
  {
    id: 7,
    name: 'Urban Leather Wallet',
    category: 'men',
    badge: 'Top rated',
    price: 1899,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80',
    description: 'Minimalist storage with premium finish and a timeless everyday profile.',
    type: 'wallet'
  },
  {
    id: 8,
    name: 'Rakhi Gift Combo',
    category: 'gift',
    badge: 'Festival pick',
    price: 3999,
    rating: 5,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
    description: 'A thoughtfully curated festive bundle with premium accessories and gift wrap.',
    type: 'gift'
  }
];

const cartCount = document.getElementById('cartCount');
const cartToggleButton = document.getElementById('cartToggle');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItemsContainer = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const catalogGrid = document.getElementById('catalogGrid');
const filterTabs = document.querySelectorAll('.filter-tab');

let cartItems = 0;
const cartProducts = [];
let activeFilter = 'all';

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`;
}

function updateCartUI() {
  if (cartCount) cartCount.textContent = String(cartItems);

  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = '';

  if (cartProducts.length === 0) {
    cartEmpty.style.display = 'block';
    if (cartTotal) cartTotal.textContent = formatPrice(0);
    return;
  }

  cartEmpty.style.display = 'none';

  let total = 0;
  cartProducts.forEach((item) => {
    total += item.price;

    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-meta">${item.categoryLabel}</span>
      </div>
      <div class="cart-item-info">
        <strong>${formatPrice(item.price)}</strong>
        <button class="cart-remove" type="button" data-name="${item.name}">Remove</button>
      </div>
    `;
    cartItemsContainer.appendChild(row);
  });

  if (cartTotal) cartTotal.textContent = formatPrice(total);

  cartItemsContainer.querySelectorAll('.cart-remove').forEach((removeButton) => {
    removeButton.addEventListener('click', () => {
      const name = removeButton.dataset.name;
      const index = cartProducts.findIndex((item) => item.name === name);
      if (index >= 0) {
        cartProducts.splice(index, 1);
        cartItems = cartProducts.length;
        updateCartUI();
      }
    });
  });
}

function toggleCart(forceOpen) {
  const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !cartDrawer.classList.contains('open');

  if (cartDrawer) {
    cartDrawer.classList.toggle('open', shouldOpen);
    cartDrawer.setAttribute('aria-hidden', String(!shouldOpen));
  }

  if (cartOverlay) {
    cartOverlay.classList.toggle('visible', shouldOpen);
    cartOverlay.setAttribute('aria-hidden', String(!shouldOpen));
  }

  if (cartToggleButton) {
    cartToggleButton.setAttribute('aria-expanded', String(shouldOpen));
  }
}

if (cartToggleButton) {
  cartToggleButton.addEventListener('click', () => toggleCart());
}

if (cartClose) {
  cartClose.addEventListener('click', () => toggleCart(false));
}

if (cartOverlay) {
  cartOverlay.addEventListener('click', () => toggleCart(false));
}

function getVisibleProducts() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  let filtered = catalogProducts.filter((product) => {
    const matchesFilter = activeFilter === 'all' || product.category === activeFilter || (activeFilter === 'gift' && product.type === 'gift');
    const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query) || product.type.toLowerCase().includes(query);
    return matchesFilter && matchesQuery;
  });

  const sortValue = sortSelect ? sortSelect.value : 'featured';

  if (sortValue === 'low-high') {
    filtered = filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'high-low') {
    filtered = filtered.sort((a, b) => b.price - a.price);
  } else if (sortValue === 'rating') {
    filtered = filtered.sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function renderCatalog() {
  if (!catalogGrid) return;

  const visibleProducts = getVisibleProducts();

  catalogGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" data-category="${product.category}">
      <img class="product-image" src="${product.image}" alt="${product.name}" />
      <div class="product-info">
        <div class="rating-row">
          <span>★</span>
          <span>${product.rating}</span>
          <span>(${product.badge})</span>
        </div>
        <h3>${product.name}</h3>
        <div class="meta-row">
          <span>${product.type}</span>
          <strong>${formatPrice(product.price)}</strong>
        </div>
        <p>${product.description}</p>
        <button class="add-cart" type="button">Add to cart</button>
      </div>
    </article>
  `).join('');

  const newButtons = catalogGrid.querySelectorAll('.add-cart');
  newButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productCard = button.closest('.product-card');
      const name = productCard?.querySelector('h3')?.textContent || 'Featured accessory';
      const type = productCard?.querySelector('.meta-row span')?.textContent || 'Curated pick';
      const priceText = productCard?.querySelector('.meta-row strong')?.textContent || '₹0';
      const price = Number(String(priceText).replace(/[^\d]/g, '')) || 0;

      cartItems += 1;
      cartProducts.push({ name, categoryLabel: type, price });
      updateCartUI();
      toggleCart(true);

      const original = button.textContent;
      button.textContent = 'Added';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = original;
        button.disabled = false;
      }, 1200);
    });
  });
}

if (searchInput) {
  searchInput.addEventListener('input', renderCatalog);
}

if (sortSelect) {
  sortSelect.addEventListener('change', renderCatalog);
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter || 'all';
    filterTabs.forEach((btn) => btn.classList.toggle('active', btn === tab));
    renderCatalog();
  });
});

renderCatalog();
updateCartUI();

const slider = document.querySelector('.product-slider');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
if (slider && prevBtn && nextBtn) {
  const step = slider.firstElementChild?.getBoundingClientRect().width || 320;
  prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -(step + 22), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: step + 22, behavior: 'smooth' });
  });
}

const chatToggle = document.querySelector('.chat-toggle');
const chatClose = document.querySelector('.chat-close');
const chatWidget = document.querySelector('.chatbot');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const quickReplies = document.querySelectorAll('.quick-replies button');

function addMessage(text, sender = 'bot') {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(query) {
  const q = query.toLowerCase();

  if (q.includes('rakh') || q.includes('offer')) {
    return 'Our Rakhi event offer gives 30% off on curated gifting sets, plus free gift wrapping for all festival orders.';
  }

  if (q.includes('limited') || q.includes('stock')) {
    return 'Yes! We currently have limited stock on the Pearl Drop Set, Golden Charm Bracelet, and Velvet Silk Wrap collections.';
  }

  if (q.includes('gift') || q.includes('accessory') || q.includes('suggest')) {
    return 'A best-selling gift idea is our Rakhi Gift Combo paired with a Pearl Drop Set for a premium, sentimental look.';
  }

  if (q.includes('delivery') || q.includes('dispatch')) {
    return 'Most orders are dispatched within 48 hours, and we offer gifting support for special occasions.';
  }

  return 'We specialize in elegant gifting accessories and premium styling pieces. Ask about Rakhi offers, delivery times, or limited stock items.';
}

if (chatToggle) {
  chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('open');
    if (chatWidget.classList.contains('open')) {
      chatInput.focus();
    }
  });
}

if (chatClose) {
  chatClose.addEventListener('click', () => chatWidget.classList.remove('open'));
}

function sendUserQuery(value) {
  const text = value.trim();
  if (!text) return;

  addMessage(text, 'user');
  const reply = getBotReply(text);
  setTimeout(() => addMessage(reply, 'bot'), 400);
  chatInput.value = '';
}

if (sendChat) {
  sendChat.addEventListener('click', () => sendUserQuery(chatInput.value));
}

if (chatInput) {
  chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      sendUserQuery(chatInput.value);
    }
  });
}

quickReplies.forEach((button) => {
  button.addEventListener('click', () => {
    sendUserQuery(button.dataset.query || button.textContent);
  });
});
