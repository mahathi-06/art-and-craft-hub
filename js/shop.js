// Art & Craft Hub - shop.js

document.addEventListener('DOMContentLoaded', function() {
    // --- PRODUCTS ---
    const products = [
        {id:'p1', name:'Origami Paper Set', price:300, img:'assets/img/origami_kit.jpg', cat:'origami'},
        {id:'p2', name:'Quilling Tool Kit', price:267, img:'assets/img/quilling tool kit.jpg', cat:'quilling'},
        {id:'p3', name:'Clay Set', price:100, img:'assets/img/clayset.jpg', cat:'clay'},
        {id:'p4', name:'DIY Décor Pack', price:800, img:'assets/img/diy decorpack.jpg', cat:'diy'},
    ];
    const productsList = document.getElementById('products-list');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Load products
    if (productsList) {
        productsList.innerHTML = '';
        products.forEach(prod => {
            const div = document.createElement('div');
            div.className = 'product-card';
            div.innerHTML = `<img src="${prod.img}" alt="${prod.name}">
                <h4>${prod.name}</h4>
                <p>₹${prod.price.toFixed(2)}</p>
                <button class="add-cart-btn" data-id="${prod.id}"><i class="fa fa-cart-plus"></i> Add to Cart</button>`;
            div.querySelector('.add-cart-btn').addEventListener('click', function() {
                addToCart(prod);
            });
            productsList.appendChild(div);
        });
    }
    // --- CART ---
    function getCart() {
        return JSON.parse(localStorage.getItem('ach_cart') || '[]');
    }
    function setCart(cart) {
        localStorage.setItem('ach_cart', JSON.stringify(cart));
        updateCartCount();
    }
    function addToCart(prod) {
        let cart = getCart();
        const found = cart.find(item => item.id === prod.id);
        if (found) found.qty += 1;
        else cart.push({...prod, qty:1});
        setCart(cart);
        showCart();
    }
    function updateCartCount() {
        let cart = getCart();
        if (cartCount) cartCount.textContent = cart.reduce((a,b) => a+b.qty, 0);
    }
    function showCart() {
        let cart = getCart();
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.qty;
            const li = document.createElement('li');
            li.innerHTML = `${item.name} x${item.qty} <span>₹${(item.price*item.qty).toFixed(2)}</span> <button class="remove-cart-btn" data-id="${item.id}"><i class="fa fa-trash"></i></button>`;
            li.querySelector('.remove-cart-btn').addEventListener('click', function() {
                removeFromCart(item.id);
            });
            cartItems.appendChild(li);
        });
        cartTotal.textContent = total.toFixed(2);
        cartModal.style.display = 'flex';
    }
    function removeFromCart(id) {
        let cart = getCart();
        cart = cart.filter(item => item.id !== id);
        setCart(cart);
        showCart();
    }
    if (cartBtn) cartBtn.addEventListener('click', showCart);
    if (closeCart) closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
    if (checkoutBtn) checkoutBtn.addEventListener('click', function() {
        window.location.href = 'checkout.html';
    });
    // Hide modal on outside click
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });
    updateCartCount();
}); 