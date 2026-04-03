// Admin Dashboard - admin.js
// Password: Ahmed#44$
// Features: Full CRUD products, orders analytics, charts, forms

const ADMIN_PASSWORD = 'Ahmed#44$';
const products = [
    // Same products data as main site
    { id: 1, name: 'iPhone 16 Pro Max', category: 'smartphones', price: 1199, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', description: 'Latest flagship', rating: 4.9, stock: 25 },
    { id: 2, name: 'MacBook Pro M3 Max', category: 'laptops', price: 3499, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', description: '16-inch pro', rating: 4.8, stock: 12 },
    { id: 3, name: 'AirPods Pro 3', category: 'audio', price: 299, image: 'https://images.unsplash.com/photo-1588423771072-896784823bea?w=400', description: 'Spatial audio', rating: 4.9, stock: 45 },
    { id: 4, name: 'RTX 5090 Gaming PC', category: 'gaming', price: 4599, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400', description: 'Ultimate rig', rating: 4.7, stock: 8 },
    { id: 5, name: 'Galaxy S25 Ultra', category: 'smartphones', price: 1299, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', description: 'Android flagship', rating: 4.8, stock: 18 },
    { id: 6, name: 'Dell XPS 16', category: 'laptops', price: 2499, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', description: 'Ultra-thin', rating: 4.6, stock: 15 },
    { id: 7, name: 'Sony WH-1000XM6', category: 'audio', price: 449, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', description: 'ANC headphones', rating: 4.9, stock: 32 },
    { id: 8, name: 'PS6 Console', category: 'gaming', price: 599, image: 'https://images.unsplash.com/photo-1606091633528-b8cfd716d9dc?w=400', description: 'Next-gen', rating: 4.9, stock: 67 },
    { id: 9, name: 'iPad Pro M4', category: 'tablets', price: 1099, image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400', description: 'OLED display', rating: 4.9, stock: 22 },
    { id: 10, name: 'Alienware Laptop', category: 'gaming', price: 2999, image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', description: 'RGB gaming', rating: 4.7, stock: 9 },
    { id: 11, name: 'Apple Watch Ultra 3', category: 'smartphones', price: 799, image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400', description: 'Rugged watch', rating: 4.8, stock: 41 },
    { id: 12, name: 'Bose SoundLink', category: 'audio', price: 199, image: 'https://images.unsplash.com/photo-1624467536976-32df6414aa9c?w=400', description: 'Portable speaker', rating: 4.7, stock: 53 }
];

let orders = JSON.parse(localStorage.getItem('adminOrders')) || [
    { id: 1, customer: 'John Doe', items: 3, total: 2897, status: 'Delivered', date: '2024-10-15' },
    { id: 2, customer: 'Sarah J', items: 1, total: 1199, status: 'Shipped', date: '2024-10-14' },
    { id: 3, customer: 'Mike M', items: 2, total: 3499, status: 'Pending', date: '2024-10-13' },
    { id: 4, customer: 'Emily R', items: 4, total: 1298, status: 'Delivered', date: '2024-10-12' },
    { id: 5, customer: 'David K', items: 1, total: 4599, status: 'Shipped', date: '2024-10-11' }
];

// DOM Elements
const els = {
    passwordOverlay: document.getElementById('passwordOverlay'),
    dashboard: document.getElementById('dashboard'),
    passwordForm: document.getElementById('passwordForm'),
    adminPassword: document.getElementById('adminPassword'),
    togglePassword: document.getElementById('togglePassword'),
    logoutBtn: document.getElementById('logoutBtn'),
    addProductForm: document.getElementById('addProductForm'),
    productsTableBody: document.getElementById('productsTableBody'),
    recentOrders: document.getElementById('recentOrders'),
    totalSales: document.getElementById('totalSales span'),
    totalOrders: document.getElementById('totalOrders span'),
    totalProducts: document.getElementById('totalProducts span'),
    visitorsToday: document.getElementById('visitorsToday span')
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Show password overlay
    els.passwordOverlay.classList.remove('hidden');

    // Event listeners
    els.passwordForm.addEventListener('submit', handleLogin);
    els.togglePassword.addEventListener('click', togglePasswordVisibility);
    els.logoutBtn.addEventListener('click', logout);
    els.addProductForm.addEventListener('submit', addProduct);

    // Load data
    updateStats();
    renderProductsTable();
    renderRecentOrders();
    initChart();

    // Auto-hide password overlay if already logged in
    if (localStorage.getItem('adminLoggedIn') === 'true') {
        enterDashboard();
    }
});

function handleLogin(e) {
    e.preventDefault();
    const password = els.adminPassword.value;

    if (password === ADMIN_PASSWORD) {
        localStorage.setItem('adminLoggedIn', 'true');
        enterDashboard();
        showNotification('Welcome to Admin Dashboard! 👑');
    } else {
        shakeElement(els.passwordForm);
        showNotification('❌ Invalid password!', 'error');
        els.adminPassword.value = '';
        els.adminPassword.focus();
    }
}

function enterDashboard() {
    els.passwordOverlay.classList.add('hidden');
    els.dashboard.classList.remove('hidden');
}

function logout() {
    localStorage.removeItem('adminLoggedIn');
    location.reload();
}

function togglePasswordVisibility() {
    const type = els.adminPassword.getAttribute('type') === 'password' ? 'text' : 'password';
    els.adminPassword.setAttribute('type', type);
    els.togglePassword.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
}

function addProduct(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newProduct = {
        id: Date.now(),
        name: formData.get('name'),
        price: parseFloat(formData.get('price')),
        category: formData.get('category'),
        image: formData.get('image'),
        description: formData.get('description'),
        rating: 4.5,
        stock: 50
    };

    products.unshift(newProduct);
    e.target.reset();
    renderProductsTable();
    updateStats();
    showNotification('✅ New product added successfully!');
}

function renderProductsTable() {
    els.productsTableBody.innerHTML = products.map(product => `
        <tr class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-600">
            <td class="px-6 py-5">
                <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded-2xl shadow-md">
            </td>
            <td class="px-6 py-5 font-semibold max-w-xs">${product.name}</td>
            <td class="px-6 py-5 font-bold text-blue-600">$${product.price.toFixed(2)}</td>
            <td class="px-6 py-5">
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">${product.category}</span>
            </td>
            <td class="px-6 py-5">
                <span class="font-bold ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-orange-600' : 'text-red-600'}">
                    ${product.stock}
                </span>
            </td>
            <td class="px-6 py-5">
                <div class="flex space-x-2">
                    <button onclick="editProduct(${product.id})" class="p-2 text-blue-600 hover:bg-blue-100 rounded-xl transition-all">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteProduct(${product.id})" class="p-2 text-red-600 hover:bg-red-100 rounded-xl transition-all">
                        <i class="fas fa-trash"></i>
                    </button>
                    <button onclick="toggleStock(${product.id})" class="p-2 text-green-600 hover:bg-green-100 rounded-xl transition-all">
                        <i class="fas fa-sync-alt"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderRecentOrders() {
    const recent = orders.slice(-5).reverse();
    els.recentOrders.innerHTML = recent.map(order => `
        <div class="p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl border-l-4 ${order.status === 'Delivered' ? 'border-emerald-400' : order.status === 'Shipped' ? 'border-blue-400' : 'border-orange-400'} hover:shadow-lg transition-all">
            <div class="flex justify-between items-start mb-2">
                <h5 class="font-bold">#${order.id}</h5>
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
            order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
        }">${order.status}</span>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">${order.customer}</p>
            <div class="flex justify-between items-center text-sm">
                <span>${order.items} items</span>
                <span class="font-bold text-lg">$${order.total}</span>
                <span class="text-xs opacity-75">${order.date}</span>
            </div>
        </div>
    `).join('');
}

function updateStats() {
    const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
    const totalOrdersCount = orders.length;
    const productsCount = products.length;

    els.totalSales.textContent = totalSales.toLocaleString();
    els.totalOrders.textContent = totalOrdersCount;
    els.totalProducts.textContent = productsCount;
    els.visitorsToday.textContent = Math.floor(Math.random() * 5000 + 2000).toLocaleString();
}

function deleteProduct(id) {
    if (confirm('Delete this product?')) {
        products = products.filter(p => p.id !== id);
        renderProductsTable();
        updateStats();
        showNotification('🗑️ Product deleted!');
    }
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    const newName = prompt('Edit name:', product.name);
    if (newName) {
        product.name = newName;
        renderProductsTable();
        showNotification('✏️ Product updated!');
    }
}

function toggleStock(id) {
    const product = products.find(p => p.id === id);
    product.stock = product.stock > 0 ? 0 : 50;
    renderProductsTable();
    showNotification(product.stock > 0 ? '✅ Restocked!' : '⛔ Out of stock!');
}

// Chart.js integration
function initChart() {
    const ctx = document.getElementById('revenueChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Revenue',
                    data: [12000, 19000, 15000, 28000, 22000, 36000, 45892],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.1)' } },
                    x: { grid: { display: false } }
                }
            }
        });
    }
}

// Utilities
function showNotification(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `fixed top-6 right-6 z-50 p-6 rounded-3xl shadow-2xl text-white font-bold transform translate-x-full animate-slide-in ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
        }`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.remove('translate-x-full'), 100);
    setTimeout(() => toast.remove(), 4000);
}

function shakeElement(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => element.style.animation = '', 500);
}

// Expose functions globally
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.toggleStock = toggleStock;

// Add Chart.js CDN dynamically
const chartScript = document.createElement('script');
chartScript.src = 'https://cdn.jsdelivr.net/npm/chart.js';
document.head.appendChild(chartScript);
