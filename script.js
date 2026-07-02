lucide.createIcons();

const DELIVERY_FEE = 49.00; 
let cart = [];
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1';

const DELIVERY_LOCATION = { lat: null, lng: null, city: "", state: "", pincode: "", country: "", name: "" };

const RESTAURANTS = [
    { id: 1, name: "Punjabi Bites", rating: 4.8, time: "10-15 min", image: "https://media.istockphoto.com/id/1311491582/photo/chilli-paneer-indian-snack-food.jpg?s=612x612&w=0&k=20&c=LLFHhwT8Kuw2_HB_B_rOucuxH2KWs_QdY2f0xDu4C24=", tags: ["Indo-Chinese"], items: [ { id: '1-101', name: "Paneer Chili", price: 199.00, restaurant: "Punjabi Bites" } ] },
    { id: 2, name: "Burger king", rating: 4.5, time: "10-12 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", tags: ["Chinese"], items: [ { id: '2-201', name: "Cheese Burger", price: 169.00, restaurant: "Burger King" }, { id: '2-202', name: "Paneer Royal Burger", price:299.00, restaurant: "Burger King" } ] },
    { id: 3, name: "Dominos", rating: 4.9, time: "15-25 min", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80", tags: ["Italian"], items: [ { id: '3-301', name: "Margherita", price: 350.00, restaurant: "Domino's" }, { id: '3-302', name: "Pepperoni", price: 425.00, restaurant: "Domino's" } ] },
    { id: 4, name: "Madras Cafe", rating: 4.5, time: "15-20 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTF8fGluZGlhbiUyMGZvb2R8ZW58MHx8MHx8fDA%3D", tags: ["Indian"], items: [ { id: '4-401', name: "Masala Dosa", price: 249.00, restaurant: "Madras Cafe" }, { id: '4-402', name: "Plain Dosa", price: 150.00, restaurant: "Madras Cafe" } ] },
    { id: 5, name: "Kamdhenu Sweets", rating: 4.5, time: "15-20 min", image: "https://media.istockphoto.com/id/522626098/photo/gajar-halwa-or-carrot-halwa-indian-sweet.webp?a=1&b=1&s=612x612&w=0&k=20&c=P96ci7X8D901EUqWHmgXF2EGUKv7ZJH3_Hn96j1Tmqk=", tags: ["Indian Sweets"], items: [ { id: '5-501', name: "Gazar Halwa", price: 99.00, restaurant: "Kamdhenu Sweets" } ] },
    { id: 6, name: "Shahi Darbar", rating: 4.5, time: "15-20 min", image: "https://media.istockphoto.com/id/1126778962/photo/indian-food-thali-indian-style-meal-with-chicken-meat-and-masala-tea-chai-on-wooden-table.jpg?s=612x612&w=0&k=20&c=TnVvNVmmp8OmNx96DgoXRDbAmrDbjVmbl5mpLvoLlQE=", tags: ["Indian"], items: [ { id: '6-601', name: "Royal Thali", price: 299.00, restaurant: "Shahi Darbar" } ] },
    { id: 7, name: "Coffee Hut", rating: 4.5, time: "15-20 min", image: "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tags: ["Drink"], items: [ { id: '7-701', name: "Cold Coffee", price: 239.00, restaurant: "Coffee Hut" } ] },
    { id: 8, name: "Sardar ji Dahi Bhalle", rating: 4.1, time: "15-20 min", image: "https://media.istockphoto.com/id/1039670828/photo/dahi-bhalla-or-dahi-vada.jpg?s=612x612&w=0&k=20&c=ZZLcaUagZLuA2B50CG1ul4YfVGEYUC56a5L1qbJDlsA=", tags: ["Indian"], items: [ { id: '8-801', name: "Dahi Vada", price: 69.00, restaurant: "Sardar ji Dahi Bhalle" } ] },
    { id: 9, name: "Haldiram Bhujiawala", rating: 4.9, time: "15-20 min", image: "https://media.istockphoto.com/id/979914742/photo/chole-bhature-or-chick-pea-curry-and-fried-puri-served-in-terracotta-crockery-over-white.webp?a=1&b=1&s=612x612&w=0&k=20&c=8pmBVIcNb-GIFnsBT0sYqfy-YtzNq7pOqc6lQZgFOPo=", tags: ["Indian"], items: [ { id: '9-901', name: "Chole Bhature", price: 89.00, restaurant: "Haldiram Bhujiawala" } ] },
];

function toggleCart() { document.getElementById('cart-sidebar').classList.toggle('open'); }

function updateCart() {
    const container = document.getElementById('cart-items');
    const count = document.getElementById('cart-count');
    let subtotal = 0, totalQty = 0;
    container.innerHTML = '';
    cart.forEach(item => {
        subtotal += item.price * item.qty;
        totalQty += item.qty;
        container.innerHTML += `<div class="cart-item"><div><b>${item.name}</b><br><small>${item.restaurant}</small></div><div>₹${(item.price*item.qty).toFixed(2)}<div class="qty-controls"><button onclick="changeQty('${item.id}', -1)">-</button><span>${item.qty}</span><button onclick="changeQty('${item.id}', 1)">+</button></div></div></div>`;
    });
    if (cart.length === 0) container.innerHTML = '<p style="text-align:center;color:#888;margin-top:50px;">Empty Cart</p>';
    count.textContent = totalQty;
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${(subtotal + DELIVERY_FEE).toFixed(2)}`;
}

function addToCart(itemId) {
    let foodItem;
    RESTAURANTS.forEach(r => { const f = r.items.find(i => i.id === itemId); if(f) foodItem = f; });
    const existing = cart.find(i => i.id === itemId);
    existing ? existing.qty++ : cart.push({...foodItem, qty:1});
    updateCart();
    toggleCart();
}

function changeQty(id, d) {
    const i = cart.findIndex(it => it.id === id);
    if(i > -1) { cart[i].qty += d; if(cart[i].qty <= 0) cart.splice(i, 1); updateCart(); }
}

function renderRestaurants() {
    const grid = document.getElementById('restaurant-grid');
    grid.innerHTML = RESTAURANTS.map(r => `
        <div class="restaurant-card">
            <div class="card-image"><img src="${r.image}"></div>
            <div class="card-info">
                <div style="display:flex;justify-content:space-between"><h3>${r.name}</h3><span>⭐ ${r.rating}</span></div>
                <p style="color:#aaa">${r.tags.join(' • ')}</p>
                <div class="food-item-list">${r.items.map(it => `<div class="food-item"><div>${it.name}<br><small>₹${it.price}</small></div><button onclick="addToCart('${it.id}')">Add</button></div>`).join('')}</div>
            </div>
        </div>`).join('');
    lucide.createIcons();
}

function openLocationModal() { document.getElementById('locationModal').style.display = 'flex'; }

function updateLocationDisplay() {
    document.getElementById('lat').value = DELIVERY_LOCATION.lat || '';
    document.getElementById('city').value = DELIVERY_LOCATION.city || '';
    document.getElementById('current-address-display').textContent = DELIVERY_LOCATION.city ? `Delivering to: ${DELIVERY_LOCATION.city}` : 'Set Delivery Location';
}

function detectLocation() {
    const btn = document.getElementById('detectBtn');
    btn.textContent = 'Detecting...';
    navigator.geolocation.getCurrentPosition(pos => {
        DELIVERY_LOCATION.lat = pos.coords.latitude;
        DELIVERY_LOCATION.lng = pos.coords.longitude;
        fetch(`${NOMINATIM_URL}&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`)
            .then(r => r.json()).then(j => {
                const a = j.address;
                DELIVERY_LOCATION.city = a.city || a.town || a.village || "";
                updateLocationDisplay();
                btn.textContent = 'Location Detected';
                setTimeout(() => document.getElementById('locationModal').style.display='none', 800);
            });
    }, () => { btn.textContent = 'Error Detecting'; });
}

function initiateCheckout() {
    if (cart.length === 0) return alert("Cart is empty!");
    if (!DELIVERY_LOCATION.lat) { alert("Set location first!"); return openLocationModal(); }
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('paymentModal').style.display = 'flex';
    lucide.createIcons();
}

function closePaymentModal() { document.getElementById('paymentModal').style.display = 'none'; }

function switchPaymentTab(method, e) {
    document.querySelectorAll('.payment-method-tab').forEach(t => t.classList.remove('active'));
    e.currentTarget.classList.add('active');
    document.querySelectorAll('.payment-section').forEach(s => s.classList.remove('active'));
    document.getElementById('pay-' + method).classList.add('active');
}

function selectUpiApp(el) {
    document.querySelectorAll('.upi-app').forEach(a => a.classList.remove('selected'));
    el.classList.add('selected');
}

function processPayment(method) {
    const btn = event.target;
    const resName = cart.length > 0 ? cart[0].restaurant : "Restaurant";
    btn.textContent = "Processing Payment...";
    btn.disabled = true;

    setTimeout(() => {
        closePaymentModal();
        document.getElementById('success-res-name').textContent = resName;
        document.getElementById('successOverlay').style.display = 'flex';
        cart = [];
        updateCart();
        lucide.createIcons();
    }, 2500);
}

/* --- NEW AUTH FUNCTIONS --- */
let isLoginMode = true;

function openAuth(mode) {
    isLoginMode = (mode === 'login');
    updateAuthUI();
    document.getElementById('auth-sidebar').classList.add('open');
    document.getElementById('auth-overlay').classList.add('open');
}

function closeAuth() {
    document.getElementById('auth-sidebar').classList.remove('open');
    document.getElementById('auth-overlay').classList.remove('open');
    // Reset to phone view
    document.getElementById('auth-view-phone').style.display = 'block';
    document.getElementById('auth-view-otp').style.display = 'none';
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    updateAuthUI();
}

function updateAuthUI() {
    const heading = document.getElementById('auth-heading');
    const switchBtn = document.getElementById('auth-switch');
    if (isLoginMode) {
        heading.innerText = 'Login';
        switchBtn.innerHTML = 'create an account';
        switchBtn.onclick = toggleAuthMode;
    } else {
        heading.innerText = 'Sign Up';
        switchBtn.innerHTML = 'login to your account';
        switchBtn.onclick = toggleAuthMode;
    }
}

function sendOtp() {
    const phone = document.getElementById('phoneInput').value;
    if (phone.length < 10) return alert("Please enter valid phone number");
    
    // Show OTP View
    document.getElementById('auth-view-phone').style.display = 'none';
    document.getElementById('auth-view-otp').style.display = 'block';
}

function verifyOtp() {
    const otp = document.getElementById('otpInput').value;
    if (otp.length !== 6) return alert("Please enter valid 6-digit OTP");

    // Success simulation
    closeAuth();
    
    // Hide Login/Signup buttons and Show Profile
    document.getElementById('auth-buttons').style.display = 'none';
    document.getElementById('user-profile').style.display = 'flex';
    
    alert("Successfully Logged In!");
}

/* --- AI ASSISTANT LOGIC (NEW) --- */
function toggleAI() {
    const win = document.getElementById('aiWindow');
    if(win.style.display === 'flex') win.style.display = 'none';
    else { win.style.display = 'flex'; document.getElementById('aiInput').focus(); }
}

function handleEnter(e) { if(e.key === 'Enter') sendUserMsg(); }

function sendQuickMsg(msg) {
    document.getElementById('aiInput').value = msg;
    sendUserMsg();
}

function sendUserMsg() {
    const input = document.getElementById('aiInput');
    const msg = input.value.trim();
    if(!msg) return;
    
    appendMsg(msg, 'user-msg');
    input.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        const response = getAIResponse(msg.toLowerCase());
        appendMsg(response, 'bot-msg');
    }, 600);
}

function appendMsg(text, className) {
    const body = document.getElementById('chatBody');
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerHTML = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function getAIResponse(input) {
    // Simple keyword matching AI
    if(input.includes('hungry') || input.includes('eat')) return "I can help! Are you in the mood for something <b>Spicy</b>, <b>Sweet</b>, or <b>Cheesy</b>?";
    if(input.includes('spicy')) return recommendFood(['Chili', 'Masala', 'Spicy']);
    if(input.includes('sweet') || input.includes('dessert')) return recommendFood(['Halwa', 'Sweet', 'Cake']);
    if(input.includes('cheese') || input.includes('burger') || input.includes('pizza')) return recommendFood(['Burger', 'Pizza', 'Cheese']);
    if(input.includes('hello') || input.includes('hi')) return "Hi there! 👋 How can I feed you today?";
    if(input.includes('thank')) return "You're welcome! Enjoy your meal. 🍔";
    if(input.includes('surprise')) {
        const random = RESTAURANTS[Math.floor(Math.random() * RESTAURANTS.length)];
        const item = random.items[0];
        return `How about trying the <b>${item.name}</b> from <b>${random.name}</b>? It's rated ⭐${random.rating}!`;
    }
    return "I'm not sure about that, but I can suggest some great <b>Burgers</b> or <b>Indian</b> food!";
}

function recommendFood(keywords) {
    let found = null;
    RESTAURANTS.forEach(r => {
        r.items.forEach(i => {
            if(!found && keywords.some(k => i.name.toLowerCase().includes(k.toLowerCase()))) {
                found = { item: i, rest: r };
            }
        });
    });
    if(found) return `I recommend the <b>${found.item.name}</b> from <b>${found.rest.name}</b> (₹${found.item.price}). It matches your mood!`;
    return "I couldn't find an exact match, but check out our Popular Restaurants section!";
}

document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants();
    document.getElementById('detectBtn').addEventListener('click', detectLocation);
});

