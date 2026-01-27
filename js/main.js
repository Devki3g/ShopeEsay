document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const menuBtn = document.querySelector('#menu-btn');
    const navbar = document.querySelector('.navbar');
    const searchBtn = document.querySelector('#search-btn');
    const searchForm = document.querySelector('.search-form');
    const cartBtn = document.querySelector('#cart-btn');
    const shoppingCart = document.querySelector('.shopping-cart');
    const loginBtn = document.querySelector('#login-btn');
    const loginForm = document.querySelector('.form-box');
    const productContainer = document.querySelector('.product-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.shopping-cart .total span');
    const checkoutBtn = document.querySelector('.checkout-btn');

    // Products Data
    const products = [
        {
            id: 1,
            name: 'Wireless Headphones',
            price: 99.99,
            oldPrice: 129.99,
            category: 'electronics',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
        },
        {
            id: 2,
            name: 'Smart Watch',
            price: 199.99,
            oldPrice: 249.99,
            category: 'electronics',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1399&q=80'
        },
        {
            id: 3,
            name: 'Men\'s T-Shirt',
            price: 24.99,
            oldPrice: 34.99,
            category: 'clothing',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80'
        },
        {
            id: 4,
            name: 'Women\'s Dress',
            price: 49.99,
            oldPrice: 69.99,
            category: 'clothing',
            image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80'
        },
        {
            id: 5,
            name: 'Coffee Maker',
            price: 79.99,
            oldPrice: 99.99,
            category: 'home',
            image: 'https://images.unsplash.com/photo-1556911467-d6e429f84bdc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
        },
        {
            id: 6,
            name: 'Blender',
            price: 59.99,
            oldPrice: 79.99,
            category: 'home',
            image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1372&q=80'
        },
        {
            id: 7,
            name: 'Laptop',
            price: 899.99,
            oldPrice: 999.99,
            category: 'electronics',
            image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80'
        },
        {
            id: 8,
            name: 'Running Shoes',
            price: 89.99,
            oldPrice: 119.99,
            category: 'clothing',
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
        }
    ];

    // Cart Items
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

    // Event Listeners
    menuBtn.addEventListener('click', () => {
        navbar.classList.toggle('active');
        searchForm.classList.remove('active');
        shoppingCart.classList.remove('active');
        loginForm.classList.remove('active');
    });

    searchBtn.addEventListener('click', () => {
        searchForm.classList.toggle('active');
        navbar.classList.remove('active');
        shoppingCart.classList.remove('active');
        loginForm.classList.remove('active');
    });

    cartBtn.addEventListener('click', () => {
        shoppingCart.classList.toggle('active');
        navbar.classList.remove('active');
        searchForm.classList.remove('active');
        loginForm.classList.remove('active');
    });

    loginBtn.addEventListener('click', () => {
        loginForm.classList.toggle('active');
        navbar.classList.remove('active');
        searchForm.classList.remove('active');
        shoppingCart.classList.remove('active');
    });

    window.addEventListener('scroll', () => {
        navbar.classList.remove('active');
        searchForm.classList.remove('active');
        shoppingCart.classList.remove('active');
        loginForm.classList.remove('active');
    });

    // Filter Products
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Set active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            displayProducts(filter);
        });
    });

    // Display Products
    function displayProducts(filter = 'all') {
        productContainer.innerHTML = '';

        const filteredProducts = filter === 'all' 
            ? products 
            : products.filter(product => product.category === filter);

        filteredProducts.forEach(product => {
            const productBox = document.createElement('div');
            productBox.className = 'product-box';
            productBox.dataset.category = product.category;
            
            productBox.innerHTML = `
                <div class="image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="content">
                    <h3>${product.name}</h3>
                    <div class="price">$${product.price} <span>$${product.oldPrice}</span></div>
                    <div class="stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <a href="#" class="btn add-to-cart" data-id="${product.id}">Add to Cart</a>
                </div>
            `;

            productContainer.appendChild(productBox);
        });

        // Add event listeners to "Add to Cart" buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(button.getAttribute('data-id'));
                addToCart(productId);
            });
        });
    }

    // Add to Cart
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const existingItem = cartItems.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cartItems.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();
    }

    // Update Cart
    function updateCart() {
        // Save to localStorage
        localStorage.setItem('cartItems', JSON.stringify(cartItems));

        // Update cart UI
        renderCartItems();

        // Update total
        updateCartTotal();
    }

    // Render Cart Items
    function renderCartItems() {
        cartItemsContainer.innerHTML = '';

        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty</p>';
            return;
        }

        cartItems.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'box';
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="content">
                    <h3>${item.name}</h3>
                    <span class="price">$${item.price}</span>
                    <span class="quantity">Qty: ${item.quantity}</span>
                </div>
                <i class="fas fa-trash trash" data-id="${item.id}"></i>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        // Add event listeners to trash icons
        document.querySelectorAll('.trash').forEach(icon => {
            icon.addEventListener('click', () => {
                const productId = parseInt(icon.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Remove from Cart
    function removeFromCart(productId) {
        cartItems = cartItems.filter(item => item.id !== productId);
        updateCart();
    }

    // Update Cart Total
    function updateCartTotal() {
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }

    // Checkout
    checkoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        alert(`Order placed! Total: $${cartTotal.textContent}`);
        cartItems = [];
        updateCart();
    });

    // Initialize
    displayProducts();
    updateCart();
});
