// ============================================
// E-COMMERCE APPLICATION - Complete JavaScript
// ============================================

// ==================== PRODUCT DATA ====================
const products = [
    {
        id: 1,
        name: "Nike Air Max 270",
        category: "Shoes",
        price: 12999,
        originalPrice: 16999,
        rating: 4.5,
        reviews: 234,
        brand: "Nike",
        description: "Experience ultimate comfort with Nike Air Max 270. Featuring the largest Air unit yet for a super-soft ride that feels as impossible as it looks. The sleek design and premium materials make this shoe perfect for both athletic performance and casual wear.",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
            "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600",
            "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600"
        ],
        colors: ["Red", "Black", "White", "Blue"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: true,
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        category: "Shoes",
        price: 14999,
        originalPrice: 18999,
        rating: 4.7,
        reviews: 189,
        brand: "Adidas",
        description: "Adidas Ultraboost 22 delivers incredible energy return with every stride. The Primeknit upper wraps your foot in adaptive support while the Boost midsole cushioning provides endless energy for your runs.",
        images: [
            "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600",
            "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600",
            "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600",
            "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600"
        ],
        colors: ["Black", "White", "Gray"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: true,
        badge: "New Arrival"
    },
    {
        id: 3,
        name: "Classic Leather Jacket",
        category: "Clothing",
        price: 8999,
        originalPrice: 12999,
        rating: 4.3,
        reviews: 156,
        brand: "Urban Style",
        description: "Premium quality leather jacket with a timeless design. Crafted from genuine leather with a soft inner lining for maximum comfort. Features multiple pockets and adjustable cuffs for a perfect fit.",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
            "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600",
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600",
            "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600"
        ],
        colors: ["Black", "Brown", "Dark Brown"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: true,
        badge: "Trending"
    },
    {
        id: 4,
        name: "Smart Watch Pro X",
        category: "Electronics",
        price: 24999,
        originalPrice: 32999,
        rating: 4.8,
        reviews: 312,
        brand: "TechGear",
        description: "Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Features a stunning AMOLED display, water resistance up to 50m, and over 100 sport modes.",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
            "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600"
        ],
        colors: ["Black", "Silver", "Rose Gold"],
        sizes: ["S", "M", "L"],
        inStock: true,
        featured: true,
        badge: "Hot Deal"
    },
    {
        id: 5,
        name: "Wireless Headphones Elite",
        category: "Electronics",
        price: 6999,
        originalPrice: 9999,
        rating: 4.4,
        reviews: 278,
        brand: "SoundMax",
        description: "Premium wireless headphones with active noise cancellation, 40-hour battery life, and Hi-Res audio support. Plush memory foam ear cushions provide all-day comfort.",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600",
            "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600"
        ],
        colors: ["Black", "White", "Blue"],
        sizes: ["One Size"],
        inStock: true,
        featured: false,
        badge: "Popular"
    },
    {
        id: 6,
        name: "Designer Sunglasses",
        category: "Accessories",
        price: 3999,
        originalPrice: 5999,
        rating: 4.2,
        reviews: 145,
        brand: "VisionX",
        description: "Stylish designer sunglasses with UV400 protection and polarized lenses. Lightweight titanium frame ensures comfort during extended wear. Comes with a premium carrying case.",
        images: [
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
            "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
            "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600",
            "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600"
        ],
        colors: ["Black", "Gold", "Silver"],
        sizes: ["One Size"],
        inStock: true,
        featured: false,
        badge: ""
    },
    {
        id: 7,
        name: "Premium Backpack",
        category: "Accessories",
        price: 4499,
        originalPrice: 6499,
        rating: 4.6,
        reviews: 198,
        brand: "TravelPro",
        description: "Durable and spacious backpack perfect for travel and daily use. Features a padded laptop compartment, anti-theft zipper, USB charging port, and water-resistant fabric.",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
            "https://images.unsplash.com/photo-1581605405669-fcdf81165b66?w=600",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600",
            "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=600"
        ],
        colors: ["Black", "Navy", "Gray", "Green"],
        sizes: ["M", "L"],
        inStock: true,
        featured: true,
        badge: "Top Rated"
    },
    {
        id: 8,
        name: "Casual Denim Shirt",
        category: "Clothing",
        price: 2499,
        originalPrice: 3999,
        rating: 4.1,
        reviews: 167,
        brand: "DenimCo",
        description: "Classic denim shirt crafted from premium cotton. Features a comfortable regular fit, button-down collar, and chest pockets. Perfect for casual and semi-formal occasions.",
        images: [
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600",
            "https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=600",
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600"
        ],
        colors: ["Blue", "Light Blue", "Dark Blue"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: false,
        badge: "Sale"
    },
    {
        id: 9,
        name: "Running Sneakers Flex",
        category: "Shoes",
        price: 7999,
        originalPrice: 10999,
        rating: 4.3,
        reviews: 223,
        brand: "SpeedRun",
        description: "Lightweight running sneakers designed for maximum flexibility and speed. Breathable mesh upper keeps your feet cool while the responsive cushioning provides energy return.",
        images: [
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
            "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600",
            "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600",
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
        ],
        colors: ["White", "Black", "Red", "Green"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: false,
        badge: ""
    },
    {
        id: 10,
        name: "Bluetooth Speaker Boom",
        category: "Electronics",
        price: 5499,
        originalPrice: 7999,
        rating: 4.5,
        reviews: 287,
        brand: "BassKing",
        description: "Portable Bluetooth speaker with 360° surround sound and deep bass. Waterproof IPX7 rated, 24-hour battery life, and built-in microphone for hands-free calls.",
        images: [
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
            "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600",
            "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600",
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600"
        ],
        colors: ["Black", "Blue", "Red"],
        sizes: ["One Size"],
        inStock: true,
        featured: true,
        badge: "Best Value"
    },
    {
        id: 11,
        name: "Formal Oxford Shoes",
        category: "Shoes",
        price: 9499,
        originalPrice: 13999,
        rating: 4.6,
        reviews: 134,
        brand: "ClassicFoot",
        description: "Elegant Oxford shoes handcrafted from genuine leather. Perfect for formal occasions and business meetings. Features a cushioned insole and durable rubber outsole.",
        images: [
            "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600",
            "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600",
            "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600",
            "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600"
        ],
        colors: ["Black", "Brown", "Tan"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: false,
        badge: "Premium"
    },
    {
        id: 12,
        name: "Cotton Hoodie Comfort",
        category: "Clothing",
        price: 3499,
        originalPrice: 4999,
        rating: 4.4,
        reviews: 201,
        brand: "CozyWear",
        description: "Super soft cotton blend hoodie perfect for everyday comfort. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs. Available in multiple trendy colors.",
        images: [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
            "https://images.unsplash.com/photo-1578768079470-0a4e6a7d08ae?w=600",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
        ],
        colors: ["Gray", "Black", "Navy", "Maroon"],
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        featured: false,
        badge: "Comfortable"
    }
];

// ==================== UTILITY FUNCTIONS ====================

// Format price in PKR
function formatPrice(price) {
    return 'Rs. ' + price.toLocaleString('en-PK');
}

// Generate star rating HTML
function generateStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    return starsHTML;
}

// Calculate discount percentage
function calcDiscount(original, current) {
    return Math.round(((original - current) / original) * 100);
}

// ==================== TOAST NOTIFICATION SYSTEM ====================
function showToast(message, type = 'success') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;

    let icon;
    switch(type) {
        case 'success': icon = 'fa-check-circle'; break;
        case 'error': icon = 'fa-exclamation-circle'; break;
        case 'warning': icon = 'fa-exclamation-triangle'; break;
        case 'info': icon = 'fa-info-circle'; break;
        default: icon = 'fa-check-circle';
    }

    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
        <div class="toast-progress"></div>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Auto remove
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== DARK MODE ====================
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');

    // Check saved preference
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcons(true);
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    if (darkModeToggleMobile) {
        darkModeToggleMobile.addEventListener('click', toggleDarkMode);
    }
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark);
    updateDarkModeIcons(isDark);
    showToast(isDark ? '🌙 Dark Mode Enabled' : '☀️ Light Mode Enabled', 'info');
}

function updateDarkModeIcons(isDark) {
    const icons = document.querySelectorAll('.dark-mode-icon');
    icons.forEach(icon => {
        icon.className = isDark
            ? 'fas fa-sun dark-mode-icon'
            : 'fas fa-moon dark-mode-icon';
    });
}

// ==================== CART SYSTEM (LocalStorage) ====================
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId, quantity = 1, selectedColor = null, selectedSize = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();

    // Check if product with same color and size exists
    const existingIndex = cart.findIndex(item =>
        item.id === productId &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: quantity,
            selectedColor: selectedColor || product.colors[0],
            selectedSize: selectedSize || product.sizes[0]
        });
    }

    saveCart(cart);
    showToast(`✅ "${product.name}" added to cart!`, 'success');
}

function removeFromCart(index) {
    let cart = getCart();
    const removedItem = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    showToast(`🗑️ "${removedItem.name}" removed from cart`, 'warning');
    if (typeof renderCart === 'function') renderCart();
}

function updateCartQuantity(index, newQuantity) {
    let cart = getCart();
    if (newQuantity <= 0) {
        removeFromCart(index);
        return;
    }
    cart[index].quantity = newQuantity;
    saveCart(cart);
    if (typeof renderCart === 'function') renderCart();
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const count = getCartItemCount();
    cartCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

// ==================== WISHLIST SYSTEM ====================
function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function toggleWishlist(productId) {
    let wishlist = getWishlist();
    const product = products.find(p => p.id === productId);
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`💔 "${product.name}" removed from wishlist`, 'info');
    } else {
        wishlist.push(productId);
        showToast(`❤️ "${product.name}" added to wishlist!`, 'success');
    }

    saveWishlist(wishlist);
    updateWishlistIcons();
}

function isInWishlist(productId) {
    return getWishlist().includes(productId);
}

function updateWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    const count = getWishlist().length;
    wishlistCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

function updateWishlistIcons() {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productId = parseInt(btn.dataset.productId);
        const icon = btn.querySelector('i');
        if (isInWishlist(productId)) {
            icon.className = 'fas fa-heart';
            btn.classList.add('active');
        } else {
            icon.className = 'far fa-heart';
            btn.classList.remove('active');
        }
    });
}

// ==================== PRODUCT CARD GENERATOR ====================
function createProductCard(product) {
    const discount = calcDiscount(product.originalPrice, product.price);
    const isWishlisted = isInWishlist(product.id);

    return `
        <div class="product-card" data-category="${product.category}" data-price="${product.price}" data-rating="${product.rating}">
            <div class="product-image-wrapper">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <span class="discount-badge">-${discount}%</span>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" data-product-id="${product.id}" onclick="toggleWishlist(${product.id})">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <img src="${product.images[0]}" alt="${product.name}" class="product-image" loading="lazy">
                <div class="product-overlay">
                    <a href="product.html?id=${product.id}" class="overlay-btn">
                        <i class="fas fa-eye"></i> View Details
                    </a>
                    <button class="overlay-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">
                    <a href="product.html?id=${product.id}">${product.name}</a>
                </h3>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    <span class="original-price">${formatPrice(product.originalPrice)}</span>
                </div>
                <div class="product-colors">
                    ${product.colors.slice(0, 4).map(color =>
                        `<span class="color-dot" style="background-color: ${color.toLowerCase()}" title="${color}"></span>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
}

// ==================== SEARCH FUNCTIONALITY ====================
function searchProducts(query) {
    query = query.toLowerCase().trim();
    if (!query) return products;
    return products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
}

// ==================== FILTER & SORT ====================
function filterProducts(productList, filters) {
    let filtered = [...productList];

    // Category filter
    if (filters.category && filters.category !== 'all') {
        filtered = filtered.filter(p => p.category === filters.category);
    }

    // Price range filter
    if (filters.minPrice !== undefined) {
        filtered = filtered.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }

    // Rating filter
    if (filters.minRating) {
        filtered = filtered.filter(p => p.rating >= filters.minRating);
    }

    // Sort
    if (filters.sort) {
        switch(filters.sort) {
            case 'price-low-high':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high-low':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'name-asc':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filtered.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'newest':
                filtered.sort((a, b) => b.id - a.id);
                break;
        }
    }

    return filtered;
}

// ==================== URL PARAMETER HELPER ====================
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    const overlay = document.getElementById('menuOverlay');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeMobileMenu() {
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeMenu) closeMenu.addEventListener('click', closeMobileMenu);
    if (overlay) overlay.addEventListener('click', closeMobileMenu);
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== GLOBAL INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initMobileMenu();
    initNavbarScroll();
    updateCartCount();
    updateWishlistCount();

    // Global search handler
    const searchForms = document.querySelectorAll('.search-form');
    searchForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('.search-input');
            const query = input.value.trim();
            if (query) {
                window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
            }
        });
    });
});