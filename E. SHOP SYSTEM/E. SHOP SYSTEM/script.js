document.addEventListener('DOMContentLoaded', function () {
    const categoryButtons = document.querySelectorAll('.category-button');
    const productsGrid = document.querySelector('.products-grid');
    const cartButton = document.querySelector('.cart-button');
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');

    // Sample product data (matches compare.html and cart.html)
    const products = {
        tv: [
            { id: 1, name: 'Smart TV 55"', price: 499.99, image: 'smart tv 55.jpg' },
            { id: 2, name: '4K Ultra HD TV', price: 699.99, image: '4k ultra hd tv.jpg' },
        ],
        audio_video: [
            { id: 3, name: 'Bluetooth Speaker', price: 99.99, image: 'bluetooth speaker.jpeg' },
            { id: 4, name: 'Home Theater System', price: 299.99, image: 'home theatre system.jpg' },
        ],
        // You can add more categories later
    };

    // Flatten all products into a single list for searching
    const allProductsList = Object.values(products).flat();

    // --- CART LOGIC (persistent using localStorage) ---

    // Load existing cart items from localStorage (array of product IDs)
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

    function updateCartDisplay() {
        if (cartButton) {
            cartButton.textContent = `Cart (${cartItems.length})`;
        }
    }

    // Allow other scripts (like cartscript.js) to refresh from storage
    window.refreshCartFromStorage = function () {
        cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        updateCartDisplay();
    };

    window.addToCart = function (productId) {
        cartItems.push(productId);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartDisplay();
        alert(`Product ${productId} added to cart!`);
    };

    // --- COMPARE + DETAILS LOGIC ---

    window.compareProduct = function (productId) {
        let compareList = JSON.parse(localStorage.getItem('compareList') || '[]');

        if (compareList.includes(productId)) {
            alert('This product is already selected for comparison.');
            return;
        }

        if (compareList.length >= 5) {
            alert('You can compare up to 5 products only.');
            return;
        }

        compareList.push(productId);
        localStorage.setItem('compareList', JSON.stringify(compareList));

        alert(`Product ${productId} added to comparison!`);
    };

    window.viewProductDetails = function (productId) {
        // For viva, a simple alert is enough
        alert(`View details for product ${productId} (details page not implemented yet).`);
        // Later you could redirect to: window.location.href = `product_details.html?id=${productId}`;
    };

    // --- RENDERING PRODUCTS INTO THE GRID ---

    function renderProducts(list) {
        if (!productsGrid) return;

        productsGrid.innerHTML = ''; // Clear existing products

        if (!list.length) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'No products found for your selection.';
            emptyMsg.style.margin = '10px 0';
            productsGrid.appendChild(emptyMsg);
            return;
        }

        list.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';

            productCard.innerHTML = `
                <img src="images/${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Rs. ${product.price.toFixed(2)}</p>
                <button class="add-to-cart">Add to Cart</button>
                <button class="compare">Compare</button>
            `;

            const addBtn = productCard.querySelector('.add-to-cart');
            const compareBtn = productCard.querySelector('.compare');

            addBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                window.addToCart(product.id);
            });

            compareBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                window.compareProduct(product.id);
            });

            productCard.addEventListener('click', () => {
                window.viewProductDetails(product.id);
            });

            productsGrid.appendChild(productCard);
        });
    }

    function loadProducts(category) {
        const list = products[category] || [];
        renderProducts(list);
    }

    function loadSearchResults(query) {
        const q = query.toLowerCase();
        const filtered = allProductsList.filter(p =>
            p.name.toLowerCase().includes(q)
        );
        renderProducts(filtered);
    }

    // --- CATEGORY BUTTONS (Products page) ---

    if (categoryButtons.length && productsGrid) {
        categoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                const category = button.getAttribute('data-category');

                // remove active from all, add to clicked
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                loadProducts(category);
            });
        });
    }

    // --- SEARCH BAR (all pages) ---

    if (searchButton && searchInput) {
        const handleSearch = () => {
            const query = searchInput.value.trim();
            if (!query) return;

            // If we're already on products page (has productsGrid), filter there
            if (productsGrid) {
                loadSearchResults(query);
            } else {
                // If on another page (home, about, contact), go to products with search parameter
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        };

        searchButton.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // --- Handle search param on products page (from other pages) ---

    if (productsGrid) {
        const params = new URLSearchParams(window.location.search);
        const searchParam = params.get('search');

        if (searchParam) {
            if (searchInput) searchInput.value = searchParam;
            loadSearchResults(searchParam);
        } else if (categoryButtons.length > 0) {
            // Default: load first category automatically
            const firstCategory = categoryButtons[0].getAttribute('data-category');
            loadProducts(firstCategory);
        }
    }

    // Initial cart state from localStorage
    updateCartDisplay();
});
