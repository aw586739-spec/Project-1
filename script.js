// E-Commerce Powerful Website - script.js
// Features: Cart system with localStorage, filters, search, animations, dark mode

// Product Data - Electronics Theme
const products = [
    {
        id: 1,
        name: 'iPhone 16 Pro Max',
        category: 'smartphones',
        price: 1199,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&crop=center',
        description: 'Latest flagship smartphone with A18 Pro chip',
        rating: 4.9
    },
    {
        id: 2,
        name: 'MacBook Pro M3 Max',
        category: 'laptops',
        price: 3499,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop&crop=center',
        description: '16-inch powerhouse for professionals',
        rating: 4.8
    },
    {
        id: 3,
        name: 'AirPods Pro 3',
        category: 'audio',
        price: 299,
        image: 'https://images.unsplash.com/photo-1588423771072-896784823bea?w=400&h=400&fit=crop&crop=center',
        description: 'Noise cancelling earbuds with spatial audio',
        rating: 4.9
    },
    {
        id: 4,
        name: 'RTX 5090 Gaming PC',
        category: 'gaming',
        price: 4599,
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=400&fit=crop&crop=center',
        description: 'Ultimate gaming rig with latest GPU',
        rating: 4.7
    },
    {
        id: 5,
        name: 'Galaxy S25 Ultra',
        category: 'smartphones',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&crop=center',
        description: 'Android powerhouse with S Pen',
        rating: 4.8
    },
    {
        id: 6,
        name: 'Dell XPS 16',
        category: 'laptops',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&crop=center',
        description: 'Ultra-thin premium laptop',
        rating: 4.6
    },
    {
        id: 7,
        name: 'Sony WH-1000XM6',
        category: 'audio',
        price: 449,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&crop=center',
        description: 'Best noise cancelling headphones',
        rating: 4.9
    },
    {
        id: 8,
        name: 'PS6 Console',
        category: 'gaming',
        price: 599,
        image: 'https://images.unsplash.com/photo-1606091633528-b8cfd716d9dc?w=400&h=400&fit=crop&crop=center',
        description: 'Next-gen gaming console',
        rating: 4.9
    },
    {
        id: 9,
        name: 'iPad Pro M4',
        category: 'tablets',
        price: 1099,
        image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=400&fit=crop&crop=center',
        description: '2024 model with OLED display',
        rating: 4.9
    },
    {
        id: 10,
        name: 'Alienware Laptop',
        category: 'gaming',
        price: 2999,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop&crop=center',
        description: 'Gaming beast with RGB lighting',
        rating: 4.7
    },
    {
        id: 11,
        name: 'Apple Watch Ultra 3',
        category: 'smartphones',
        price: 799,
        image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&h=400&fit=crop&crop=center',
        description: 'Rugged smartwatch for adventurers',
        rating: 4.8
    },
    {
        id: 12,
        name: 'Bose SoundLink',
        category: 'audio',
        price: 199,
        image: 'https://images.unsplash.com/photo-1624467536976-32df6414aa9c?w=400&h=400&fit=crop&crop=center',
        description: 'Portable Bluetooth speaker',
        rating: 4.7
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const elements = {
    productsGrid: document.getElementById('productsGrid'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    cartModal: document.getElementById('cartModal'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    cartCount: document.getElementById('cartCount'),
    cartToggle: document.getElementById('cartToggle'),
    closeCart: document.getElementById('closeCart'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    categoryFilter: document.getElementById('categoryFilter'),
    sortFilter: document.getElementById('sortFilter'),
    searchInput: document.getElementById('searchInput'),
    mobileSearch: document.getElementById('mobileSearch'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    closeMobileMenu: document.getElementById('closeMobileMenu')
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();

    // Event Listeners
    elements.cartToggle.addEventListener('click', toggleCart);
    elements.closeCart.addEventListener('click', toggleCart);
    elements.checkoutBtn.addEventListener('click', checkout);
    elements.categoryFilter.addEventListener('change', filterProducts);
    elements.sortFilter.addEventListener('change', sortProducts);
    elements.searchInput.addEventListener('input', debounce(searchProducts, 300));
    elements.mobileSearch.addEventListener('input', debounce(searchProducts, 300));
    elements.themeToggle.addEventListener('click', toggleTheme);
    elements.mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    elements.closeMobileMenu.addEventListener('click', toggleMobileMenu);

    // Close modal on outside click
    elements.cartModal.addEventListener('click', (e) => {
        if (e.target === elements.cartModal) toggleCart();
    });

    // Smooth scroll for shop now button
    document.querySelector('button:contains("Shop Now")')?.scrollIntoView({ behavior: 'smooth' });

    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Render Products
function renderProducts(productList) {
    elements.loadingSpinner.classList.add('hidden');
    elements.productsGrid.innerHTML = productList.map(product => createProductCard(product)).join('');

    // Add event listeners to new buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => addToCart(e.target.dataset.id));
    });
}

function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    return `
        <div class="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:scale-105 animate-slide-up">
            <div class="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">${product.category}</div>
            </div>
            <div class="p-8">
                <h4 class="text-2xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">${product.name}</h4>
                <p class="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-2">${product.description}</p>
                <div class="flex items-center justify-between mb-6">
                    <div class="text-3xl font-bold text-blue-600">${formatCurrency(product.price)}</div>
                    <div class="flex text-yellow-400 text-xl">${stars}</div>
                </div>
                <button class="w-full add-to-cart bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 group" data-id="${product.id}">
                    <i class="fas fa-cart-plus mr-2"></i>Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    const existingItem = cart.find(item => item.id == productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    saveCart();
    updateCartUI();
}

function updateCartQuantity(id, delta) {
    const item = cart.find(item => item.id == id);
    if (item) {
        item.quantity = Math.max(1, item.quantity + delta);
        if (item.quantity === 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
    if (cart.length === 0) {
        return '<div class="text-center py-12 text-gray-500 dark:text-gray-400"><i class="fas fa-shopping-cart text-6xl mb-4 opacity-50"></i><p class="text-2xl font-semibold mb-2">Your cart is empty</p><p>Add some amazing products to get started!</p></div>';
    }

    return cart.map(item => {
        const itemTotal = item.price * item.quantity;
        return `
            <div class="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl group hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-xl">
                <div class="flex-1 min-w-0">
                    <h5 class="font-semibold line-clamp-2 mb-1">${item.name}</h5>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">${formatCurrency(item.price)} each</p>
                    <div class="flex items-center space-x-3">
                        <button onclick="updateCartQuantity(${item.id}, -1)" class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">-</button>
                        <span class="font-semibold text-lg w-8 text-center">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)" class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">+</button>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-bold text-xl">${formatCurrency(itemTotal)}</p>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 text-sm font-semibold mt-1 transition-colors">Remove</button>
                </div>
            </div>
        `;
    }).join('');
}

function updateCartUI() {
    elements.cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.classList.toggle('hidden', cart.length === 0);
    elements.cartItems.innerHTML = renderCart();
    elements.cartTotal.textContent = formatCurrency(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));
    elements.checkoutBtn.disabled = cart.length === 0;
}

function toggleCart() {
    elements.cartModal.classList.toggle('hidden');
    if (!elements.cartModal.classList.contains('hidden')) {
        updateCartUI();
    }
}

function checkout() {
    if (cart.length > 0) {
        alert(`Order placed successfully! Total: ${elements.cartTotal.textContent}\n\nThanks for shopping at PowerShop! 🎉`);
        cart = [];
        saveCart();
        updateCartUI();
        toggleCart();
    }
}

// Filter & Sort
function filterProducts() {
    const category = elements.categoryFilter.value;
    let filtered = products;
    if (category !== 'all') {
        filtered = products.filter(p => p.category === category);
    }
    applyFilters(filtered);
}

function sortProducts() {
    let sorted = [...displayedProducts || products];
    const sortBy = elements.sortFilter.value;

    switch (sortBy) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
        default:
            sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    renderProducts(sorted);
}

let displayedProducts = products;
function applyFilters(filtered) {
    let sorted = filtered;
    const sortBy = elements.sortFilter.value;
    // Apply same sorting logic as above
    switch (sortBy) {
        case 'price-asc': sorted.sort((a, b) => a.price - b.price); break;
        case 'price-desc': sorted.sort((a, b) => b.price - a.price); break;
        default: sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    displayedProducts = sorted;
    renderProducts(sorted);
}

function searchProducts() {
    const query = (elements.searchInput.value + elements.mobileSearch.value).toLowerCase().trim();
    if (!query) {
        renderProducts(products);
        return;
    }

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    applyFilters(filtered);
}

// Utilities
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

function showNotification(message) {
    // Simple toast notification
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 animate-slide-up opacity-0 transform translate-x-full transition-all duration-500 font-semibold';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('opacity-0', 'translate-x-full');
    }, 100);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
}

function toggleMobileMenu() {
    elements.mobileMenu.classList.toggle('translate-x-full');
}

function animateOnScroll() {
    const animatedElements = document.querySelectorAll('.animate-slide-up:not(.animated)');
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            el.classList.add('animated');
        }
    });
}

// Load theme on startup
if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
}

// Expose functions globally for onclick handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.addToCart = addToCart;
