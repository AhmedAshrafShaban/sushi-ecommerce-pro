/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

const navLink = document.querySelectorAll('.nav__link');
navLink.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
}));

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    window.scrollY >= 50 ? header.classList.add('bg-header') : header.classList.remove('bg-header');
};
window.addEventListener('scroll', scrollHeader);

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUpEl = document.getElementById('scroll-up');
    window.scrollY >= 350 ? scrollUpEl.classList.add('show-scroll') : scrollUpEl.classList.remove('show-scroll');
};
window.addEventListener('scroll', scrollUp);

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'ri-sun-line';

const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    themeButton.classList[selectedIcon === 'ri-sun-line' ? 'add' : 'remove'](iconTheme);
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    localStorage.setItem('selected-theme', document.body.classList.contains(darkTheme) ? 'dark' : 'light');
    localStorage.setItem('selected-icon', themeButton.classList.contains(iconTheme) ? 'ri-sun-line' : 'ri-moon-line');
});

/*=============== SHOPPING CART LOGIC ===============*/
const cartOpen = document.getElementById('cart-open');
const cartClose = document.getElementById('cart-close');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const toastEl = document.getElementById('toast');
const toastMsg = document.getElementById('toast-message');

let cart = JSON.parse(localStorage.getItem('sushi-cart')) || [];

function openCart() {
    cartDrawer.classList.add('show-cart');
    cartOverlay.classList.add('show-cart');
}

function closeCart() {
    cartDrawer.classList.remove('show-cart');
    cartOverlay.classList.remove('show-cart');
}

if (cartOpen) cartOpen.addEventListener('click', openCart);
if (cartClose) cartClose.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

let toastTimeout;
function showToast(msg) {
    toastMsg.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.remove('show');
    }, 2200);
}

function saveCart() {
    localStorage.setItem('sushi-cart', JSON.stringify(cart));
}

function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalCount;
    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty.<br>Add some delicious sushi!</p>`;
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" class="cart-item__img">
            <div>
                <h4 class="cart-item__name">${item.name}</h4>
                <span class="cart-item__price">$${(item.price * item.qty).toFixed(2)}</span>
                <div class="cart-item__controls">
                    <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                </div>
            </div>
            <button class="cart-item__remove" onclick="removeItem('${item.id}')" title="Remove">
                <i class="ri-delete-bin-6-line"></i>
            </button>
        </div>
    `).join('');
}

window.updateQty = (id, change) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    renderCart();
};

window.removeItem = (id) => {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
};

document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const img = btn.dataset.img;

        const existing = cart.find(i => i.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id, name, price, img, qty: 1 });
        }
        saveCart();
        renderCart();
        showToast(`${name} added to cart!`);
    });
});

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
        }
        alert('Order placed successfully! Total: ' + cartTotalEl.textContent);
        cart = [];
        saveCart();
        renderCart();
        closeCart();
    });
}

const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed successfully!');
        newsletterForm.reset();
    });
}

renderCart();

/*=============== SCROLL REVEAL ANIMATION ===============*/
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 200,
    });
    sr.reveal('.home__img, .newsletter__container, .footer__logo, .footer__description, .footer__content, .footer__info');
    sr.reveal('.home__data', { origin: 'bottom' });
    sr.reveal('.about__data, .recently__data', { origin: 'left' });
    sr.reveal('.about__img, .recently__img', { origin: 'right' });
    sr.reveal('.popular__card', { interval: 100 });
}
