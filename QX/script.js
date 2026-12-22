document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds per slide
    let sliderTimer;

    // Function to go to a specific slide
    function goToSlide(index) {
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        // Update current slide index
        currentSlide = index;

        // Add active class to new slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');

        // Apply horizontal scroll
        sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Function to go to the next slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
    }

    // Start automatic slider
    function startSlider() {
        sliderTimer = setInterval(nextSlide, slideInterval);
    }

    // Stop automatic slider
    function stopSlider() {
        clearInterval(sliderTimer);
    }

    // Add click event to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            // Reset the timer when a dot is clicked
            stopSlider();
            startSlider();
        });
    });

    // Pause slider on hover
    const heroSlider = document.querySelector('.hero-slider');
    heroSlider.addEventListener('mouseenter', stopSlider);
    heroSlider.addEventListener('mouseleave', startSlider);

    // Initialize the slider
    startSlider();

    // Newsletter Popup Logic
    const popup = document.getElementById('newsletterPopup');
    const closePopupBtn = document.getElementById('closePopup');

    if (popup && closePopupBtn) {
        // Show popup after 1.5 seconds
        setTimeout(() => {
            popup.classList.add('show');
        }, 1500);

        // Close popup on button click
        closePopupBtn.addEventListener('click', () => {
            popup.classList.remove('show');
        });

        // Close popup when clicking outside the content
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.classList.remove('show');
            }
        });
    }
    // Login Modal Logic
    const loginPopup = document.getElementById('loginPopup');
    const loginLink = document.getElementById('loginLink');
    const userIcon = document.getElementById('userIcon');
    const closeLoginBtn = document.getElementById('closeLogin');

    const toggleLogin = (e) => {
        if (e) e.preventDefault();
        loginPopup.classList.add('show');
    };

    if (loginLink) loginLink.addEventListener('click', toggleLogin);
    if (userIcon) userIcon.addEventListener('click', toggleLogin);

    if (loginPopup && closeLoginBtn) {
        closeLoginBtn.addEventListener('click', () => {
            loginPopup.classList.remove('show');
        });

        loginPopup.addEventListener('click', (e) => {
            if (e.target === loginPopup) {
                loginPopup.classList.remove('show');
            }
        });
    }

    // Cart Drawer Elements
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCart');
    const cartIcon = document.querySelector('.icon-cart');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const cartBadge = document.querySelector('.cart-count');

    let cart = [];
    let cartTotal = 0;

    const toggleCart = () => {
        cartDrawer.classList.toggle('active');
        cartOverlay.classList.toggle('active');
        document.body.style.overflow = cartDrawer.classList.contains('active') ? 'hidden' : '';
    };

    if (cartIcon) cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        toggleCart();
    });

    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    // Wishlist Logic
    const wishlistBadge = document.querySelector('.count-badge-red');
    let wishlistCount = 0;

    document.addEventListener('click', (e) => {
        // Wishlist Button Click
        const wishlistBtn = e.target.closest('.add-to-wishlist');
        if (wishlistBtn) {
            e.preventDefault();
            wishlistCount++;
            if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
            showNotification('Added to Wishlist!');
        }

        // Cart Button Click
        const cartBtn = e.target.closest('.add-to-cart');
        if (cartBtn) {
            e.preventDefault();

            // Get product info from parent
            const productItem = cartBtn.closest('.product-item') || cartBtn.closest('.discount-item');
            if (productItem) {
                const name = productItem.querySelector('.product-name, .discount-name').textContent;
                const priceStr = productItem.querySelector('.product-price, .discount-price').textContent;
                const price = parseFloat(priceStr.replace('$', ''));
                const image = productItem.querySelector('img').src;

                addToCart(name, price, image);
                showNotification('Added to Cart!');
            }
        }

        // Quick View Click
        const quickViewBtn = e.target.closest('.quick-view');
        if (quickViewBtn) {
            e.preventDefault();
            showNotification('Quick View feature coming soon!');
        }

        // Compare Click
        const compareBtn = e.target.closest('.add-to-compare');
        if (compareBtn) {
            e.preventDefault();
            showNotification('Added to Compare!');
        }

        // Remove from Cart Click
        const removeBtn = e.target.closest('.remove-item');
        if (removeBtn) {
            const index = parseInt(removeBtn.dataset.index);
            removeFromCart(index);
        }
    });

    function addToCart(name, price, image) {
        cart.push({ name, price, image });
        updateCartUI();
        // Optional: Open cart automatically when item added
        // if (!cartDrawer.classList.contains('active')) toggleCart();
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartUI();
    }

    function updateCartUI() {
        // Update badge
        if (cartBadge) cartBadge.textContent = `(${cart.length})`;

        // Update items list
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="empty-cart-msg">Your cart is currently empty.</div>';
            cartTotal = 0;
        } else {
            cartItemsList.innerHTML = '';
            cartTotal = 0;

            cart.forEach((item, index) => {
                cartTotal += item.price;
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                        <button class="remove-item" data-index="${index}">Remove</button>
                    </div>
                `;
                cartItemsList.appendChild(itemEl);
            });
        }

        // Update subtotal
        if (cartSubtotalEl) cartSubtotalEl.textContent = `$${cartTotal.toFixed(2)}`;
    }


    // Helper: Show simple notification
    function showNotification(message) {
        // Remove existing notifications if too many
        const existingNotifications = document.querySelectorAll('.shop-notification');
        if (existingNotifications.length > 2) {
            existingNotifications[0].remove();
        }

        const notification = document.createElement('div');
        notification.className = 'shop-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        // Trigger reflow for transition
        notification.offsetHeight;

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 2000);
    }

    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Circular Rotating Text Logic
    const rotatingText = document.getElementById('rotatingText');
    if (rotatingText) {
        const text = rotatingText.innerText;
        rotatingText.innerHTML = "";

        for (let i = 0; i < text.length; i++) {
            const span = document.createElement('span');
            span.innerText = text[i];
            span.style.transform = `rotate(${i * (360 / text.length)}deg)`;
            rotatingText.appendChild(span);
        }
    }

    // Recent Purchase Notification Logic
    const purchaseNotify = document.getElementById('purchaseNotification');
    const closePurchaseBtn = document.getElementById('closePurchase');

    if (purchaseNotify && closePurchaseBtn) {
        const purchaseName = document.getElementById('purchaseName');
        const purchaseLoc = document.getElementById('purchaseLoc');
        const purchaseTime = document.getElementById('purchaseTime');
        const purchaseImg = document.getElementById('purchaseImg');

        const purchases = [
            { name: "Classic White Tennis Sneakers", loc: "Beijing, China", time: "about 26 minutes ago", img: "assets/prod1.png" },
            { name: "Waterproof Hiking Boots", loc: "London, UK", time: "about 5 minutes ago", img: "assets/prod2.png" },
            { name: "Classic Leather Sneakers", loc: "New York, USA", time: "about 1 hour ago", img: "assets/prod3.png" },
            { name: "High-Top Canvas Sneakers", loc: "Paris, France", time: "about 24 minutes ago", img: "assets/prod4.png" },
            { name: "Chunky Platform Sandals", loc: "Tokyo, Japan", time: "about 8 minutes ago", img: "assets/cat_sandals.png" }
        ];

        let purchaseIndex = 0;

        function showNextPurchase() {
            const item = purchases[purchaseIndex];

            // Update content
            purchaseName.textContent = item.name;
            purchaseLoc.textContent = item.loc;
            purchaseTime.textContent = item.time;
            purchaseImg.src = item.img;

            // Show notification
            purchaseNotify.classList.add('show');

            // Hide after 7 seconds
            setTimeout(() => {
                purchaseNotify.classList.remove('show');
            }, 7000);

            // Increment index
            purchaseIndex = (purchaseIndex + 1) % purchases.length;
        }

        // Show first one after 5 seconds
        setTimeout(showNextPurchase, 5000);

        // Show every 20 seconds
        setInterval(showNextPurchase, 20000);

        // Close button
        closePurchaseBtn.addEventListener('click', () => {
            purchaseNotify.classList.remove('show');
        });
    }
});



