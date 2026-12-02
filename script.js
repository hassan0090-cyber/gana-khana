const WHATSAPP_NUMBER = '923218405690';

function openWhatsApp(message) {
    const cleanPhone = String(WHATSAPP_NUMBER).replace(/\D/g, '');
    const url = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) {
        window.location.href = url;
    }
}

// ================= 1. SIDE DRAWER (THREE LINES MENU) =================
const menuToggle = document.getElementById('menuToggle');
const sideDrawer = document.getElementById('sideDrawer');
const closeDrawer = document.getElementById('closeDrawer');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const drawerLinks = document.querySelectorAll('.drawer-links a');

function openMenu() {
    sideDrawer.classList.add('open');
    sidebarOverlay.classList.add('show');
}

function closeMenu() {
    sideDrawer.classList.remove('open');
    sidebarOverlay.classList.remove('show');
}

menuToggle.addEventListener('click', openMenu);
closeDrawer.addEventListener('click', closeMenu);
sidebarOverlay.addEventListener('click', closeMenu);

drawerLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// ================= 2. OPENING HOURS MODAL (BRAND CLICK) =================
const hoursTrigger = document.getElementById('hoursTrigger');
const hoursOverlay = document.getElementById('hoursOverlay');
const closeHoursModal = document.getElementById('closeHoursModal');

const todayIndex = new Date().getDay().toString();
document.querySelectorAll('#hoursList li').forEach(li => {
    if (li.getAttribute('data-day') === todayIndex) {
        li.classList.add('today');
    }
});

function openHoursModal() {
    hoursOverlay.classList.add('show');
}

function closeHoursModalFn() {
    hoursOverlay.classList.remove('show');
}

hoursTrigger.addEventListener('click', openHoursModal);
closeHoursModal.addEventListener('click', closeHoursModalFn);

hoursOverlay.addEventListener('click', (e) => {
    if (e.target === hoursOverlay) {
        closeHoursModalFn();
    }
});

// ================= 3. LIVE SEARCH BAR FUNCTIONALITY =================
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    searchBox.classList.toggle('active');
    if (searchBox.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        filterMenu('');
    }
});

searchInput.addEventListener('input', (e) => {
    filterMenu(e.target.value.toLowerCase().trim());
});

function filterMenu(query) {
    const allSections = document.querySelectorAll('.menu-section');

    allSections.forEach(section => {
        if (section.id === 'singer' || section.id === 'reviews' || section.id === 'about') {
            const text = section.innerText.toLowerCase();
            section.style.display = (!query || text.includes(query)) ? 'block' : 'none';
            return;
        }

        const cards = section.querySelectorAll('.food-card');
        let visibleCount = 0;

        cards.forEach(card => {
            const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
            const desc = card.querySelector('p')?.innerText.toLowerCase() || '';
            const used = (card.getAttribute('data-used') || '').toLowerCase();

            if (title.includes(query) || desc.includes(query) || used.includes(query)) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        section.style.display = visibleCount > 0 ? 'block' : 'none';
    });
}

// ================= 4. STICKY CATEGORY HIGHLIGHT & SCROLL =================
const catPills = document.querySelectorAll('.cat-pill');
const sections = document.querySelectorAll('.menu-section');
const scrollBtn = document.getElementById('scrollTopBtn');

catPills.forEach(pill => {
    pill.addEventListener('click', function () {
        catPills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }

    let current = '';
    sections.forEach(section => {
        if (section.style.display !== 'none') {
            const sectionTop = section.offsetTop - 185;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        }
    });

    if (current) {
        catPills.forEach(pill => {
            pill.classList.remove('active');
            if (pill.getAttribute('href') === `#${current}`) {
                pill.classList.add('active');
                pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        });
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================= 5. REVIEW SUBMISSION PROCESS (WHATSAPP + LIST) =================
const reviewForm = document.getElementById('reviewForm');
const reviewsList = document.getElementById('reviewsList');

if (reviewForm && reviewsList) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('reviewerName').value.trim();
        const rating = document.getElementById('reviewRating').value;
        const messageText = document.getElementById('reviewMessage').value.trim();

        if (!name || !messageText) return;

        const entry = document.createElement('div');
        entry.className = 'review-entry';
        entry.innerHTML = `
            <div class="review-top">
                <strong>${name}</strong>
                <span class="review-stars"><i class="fas fa-star"></i> ${rating}</span>
            </div>
            <p>${messageText}</p>
        `;
        reviewsList.prepend(entry);

        const waMessage = [
            'Hello Gana Khana,',
            'New Customer Review:',
            `Name: ${name}`,
            `Rating: ${rating}`,
            `Review: ${messageText}`
        ].join('\n');

        openWhatsApp(waMessage);
        reviewForm.reset();
    });
}

// ================= 6. COMPLAINT REGISTRATION PROCESS (WHATSAPP) =================
const complaintForm = document.getElementById('complaintForm');

if (complaintForm) {
    complaintForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('complainantName').value.trim();
        const phone = document.getElementById('complainantPhone').value.trim();
        const category = document.getElementById('complaintType').value;
        const details = document.getElementById('complaintDetails').value.trim();

        if (!name || !phone || !details) return;

        const waMessage = [
            'Hello Gana Khana Management,',
            'I want to register a complaint:',
            `Name: ${name}`,
            `Contact: ${phone}`,
            `Category: ${category}`,
            `Details: ${details}`
        ].join('\n');

        openWhatsApp(waMessage);
        complaintForm.reset();
    });
}

// ================= 7. CART & MODAL STATE (FOOD ITEMS ONLY) =================
const DELIVERY_RATE_PER_KM = 50;

const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const kmDisplayEl = document.getElementById('kmDisplay');
const deliveryFeeTextEl = document.getElementById('deliveryFeeText');
const cartTotalEl = document.getElementById('cartTotal');
const deliveryKmInput = document.getElementById('deliveryKmInput');
const miniAddCartBtn = document.getElementById('miniAddCartBtn');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

const miniDetailWindow = document.getElementById('miniDetailWindow');
const closeMiniWindow = document.getElementById('closeMiniWindow');
const miniImg = document.getElementById('miniImg');
const miniTitle = document.getElementById('miniTitle');
const miniDesc = document.getElementById('miniDesc');
const miniPrice = document.getElementById('miniPrice');
const miniTime = document.getElementById('miniTime');
const miniUsed = document.getElementById('miniUsed');
const miniOptionBox = document.getElementById('miniOptionBox');
const miniOptionSelect = document.getElementById('miniOptionSelect');

let cart = [];
let currentCardSelection = null;

function buildPriceOptions(titleText, descText, rawPriceText) {
    const numbers = (rawPriceText || '').match(/\d+/g) || [];
    if (numbers.length <= 1) {
        const val = numbers[0] ? parseInt(numbers[0], 10) : 0;
        return [{ label: 'Standard', unitPrice: val }];
    }

    const lowerTitle = (titleText || '').toLowerCase();
    const lowerDesc = (descText || '').toLowerCase();

    if (lowerTitle.includes('pizza') && numbers.length === 3) {
        return [
            { label: 'Small (S)', unitPrice: parseInt(numbers[0], 10) },
            { label: 'Medium (M)', unitPrice: parseInt(numbers[1], 10) },
            { label: 'Large (L)', unitPrice: parseInt(numbers[2], 10) }
        ];
    }

    if (lowerDesc.includes('chicken') && lowerDesc.includes('beef') && numbers.length === 2) {
        return [
            { label: 'Chicken', unitPrice: parseInt(numbers[0], 10) },
            { label: 'Beef', unitPrice: parseInt(numbers[1], 10) }
        ];
    }

    if (lowerDesc.includes('half') && lowerDesc.includes('full') && numbers.length === 2) {
        return [
            { label: 'Half', unitPrice: parseInt(numbers[0], 10) },
            { label: 'Full', unitPrice: parseInt(numbers[1], 10) }
        ];
    }

    if (lowerDesc.includes('small') && lowerDesc.includes('full') && numbers.length === 2) {
        return [
            { label: 'Small', unitPrice: parseInt(numbers[0], 10) },
            { label: 'Full', unitPrice: parseInt(numbers[1], 10) }
        ];
    }

    if (lowerDesc.includes('6 pcs') && lowerDesc.includes('12 pcs') && numbers.length === 2) {
        return [
            { label: '6 Pcs', unitPrice: parseInt(numbers[0], 10) },
            { label: '12 Pcs', unitPrice: parseInt(numbers[1], 10) }
        ];
    }

    if (lowerDesc.includes('2 pcs') && lowerDesc.includes('4 pcs') && numbers.length === 2) {
        return [
            { label: '2 Pcs', unitPrice: parseInt(numbers[0], 10) },
            { label: '4 Pcs', unitPrice: parseInt(numbers[1], 10) }
        ];
    }

    return numbers.map((numStr, i) => ({
        label: `Option ${i + 1}`,
        unitPrice: parseInt(numStr, 10)
    }));
}

function openCart() {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('show');
}

function closeCart() {
    if (!cartDrawer || !cartOverlay) return;
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('show');
}

function getDistanceKm() {
    const raw = parseFloat(deliveryKmInput ? deliveryKmInput.value : '0');
    return isNaN(raw) || raw < 0 ? 0 : raw;
}

function getDeliveryFee() {
    return Math.round(getDistanceKm() * DELIVERY_RATE_PER_KM);
}

function addToCart(item) {
    const existing = cart.find(
        entry => entry.title === item.title && entry.optionLabel === item.optionLabel && entry.unitPrice === item.unitPrice
    );
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    renderCart();
}

function updateQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function renderCart() {
    if (!cartItemsContainer || !cartCountEl || !cartTotalEl) return;

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const km = getDistanceKm();
    const deliveryFee = cart.length > 0 ? getDeliveryFee() : 0;
    const grandTotal = subtotal + deliveryFee;

    cartCountEl.innerText = totalQty;
    if (cartSubtotalEl) cartSubtotalEl.innerText = `Rs ${subtotal}`;
    if (kmDisplayEl) kmDisplayEl.innerText = km;
    if (deliveryFeeTextEl) deliveryFeeTextEl.innerText = `Rs ${deliveryFee}`;
    cartTotalEl.innerText = `Rs ${grandTotal}`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is currently empty. Click on any menu item to add it.</p>';
        return;
    }

    cartItemsContainer.innerHTML = '';
    cart.forEach((item, idx) => {
        const lineTotal = item.unitPrice * item.qty;
        const labelText = item.optionLabel && item.optionLabel !== 'Standard' ? ` (${item.optionLabel})` : '';
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}${labelText}</h4>
                <span class="cart-item-unit">Price: Rs ${item.unitPrice} each</span>
                <span class="cart-item-total">Item Total: Rs ${lineTotal}</span>
            </div>
            <div class="cart-qty-controls">
                <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });
}

// Open floating detail modal ONLY for food menu cards
document.querySelectorAll('.menu-section:not(#singer):not(#reviews):not(#about) .food-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();

        const imgEl = card.querySelector('.card-img img');
        const titleEl = card.querySelector('h3');
        const descEl = card.querySelector('p');
        const priceEl = card.querySelector('.price');

        const titleText = titleEl ? titleEl.innerText.trim() : 'Item';
        const descText = descEl ? descEl.innerText.trim() : '';
        const rawPriceText = priceEl ? priceEl.innerText.trim() : 'Rs 0';

        if (imgEl && imgEl.getAttribute('src')) {
            miniImg.src = imgEl.getAttribute('src');
            miniImg.alt = titleText;
            miniImg.parentElement.style.display = 'block';
        } else {
            miniImg.parentElement.style.display = 'none';
        }

        miniTitle.innerText = titleText;
        miniDesc.innerText = descText;
        miniPrice.innerText = rawPriceText;

        miniTime.innerText = card.getAttribute('data-time') || '15 - 25 mins (Freshly prepared)';
        miniUsed.innerText = card.getAttribute('data-used') || (descText || 'Fresh quality ingredients');

        const options = buildPriceOptions(titleText, descText, rawPriceText);
        if (options.length > 1 && miniOptionBox && miniOptionSelect) {
            miniOptionSelect.innerHTML = '';
            options.forEach((opt, index) => {
                const optionEl = document.createElement('option');
                optionEl.value = index;
                optionEl.textContent = `${opt.label} — Rs ${opt.unitPrice}`;
                miniOptionSelect.appendChild(optionEl);
            });
            miniOptionBox.style.display = 'block';
            miniPrice.innerText = `Rs ${options[0].unitPrice} (${options[0].label})`;
        } else if (miniOptionBox) {
            miniOptionBox.style.display = 'none';
            miniPrice.innerText = `Rs ${options[0].unitPrice}`;
        }

        currentCardSelection = {
            title: titleText,
            options
        };

        miniDetailWindow.classList.remove('open');
        void miniDetailWindow.offsetWidth;
        miniDetailWindow.classList.add('open');
    });
});

if (miniOptionSelect) {
    miniOptionSelect.addEventListener('change', () => {
        if (!currentCardSelection) return;
        const selectedIdx = parseInt(miniOptionSelect.value, 10) || 0;
        const chosen = currentCardSelection.options[selectedIdx] || currentCardSelection.options[0];
        miniPrice.innerText = `Rs ${chosen.unitPrice} (${chosen.label})`;
    });
}

if (miniAddCartBtn) {
    miniAddCartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!currentCardSelection) return;

        const selectedIdx = (currentCardSelection.options.length > 1 && miniOptionSelect)
            ? (parseInt(miniOptionSelect.value, 10) || 0)
            : 0;
        const chosen = currentCardSelection.options[selectedIdx] || currentCardSelection.options[0];

        addToCart({
            title: currentCardSelection.title,
            optionLabel: chosen.label,
            unitPrice: chosen.unitPrice
        });

        miniDetailWindow.classList.remove('open');
        openCart();
    });
}

closeMiniWindow.addEventListener('click', () => {
    miniDetailWindow.classList.remove('open');
});

document.addEventListener('click', (e) => {
    if (
        miniDetailWindow.classList.contains('open') &&
        !miniDetailWindow.contains(e.target) &&
        !e.target.closest('.food-card')
    ) {
        miniDetailWindow.classList.remove('open');
    }
});

if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.qty-btn');
        if (!btn) return;
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const action = btn.getAttribute('data-action');
        if (action === 'inc') updateQty(idx, 1);
        if (action === 'dec') updateQty(idx, -1);
    });
}

if (deliveryKmInput) {
    deliveryKmInput.addEventListener('input', renderCart);
}

if (openCartBtn) openCartBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        renderCart();
    });
}

if (whatsappOrderBtn) {
    whatsappOrderBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
        const km = getDistanceKm();
        const deliveryFee = getDeliveryFee();
        const grandTotal = subtotal + deliveryFee;

        const itemLines = cart.map(item => {
            const opt = item.optionLabel && item.optionLabel !== 'Standard' ? ` [${item.optionLabel}]` : '';
            const lineTotal = item.unitPrice * item.qty;
            return `• ${item.title}${opt} — Rs ${item.unitPrice} x ${item.qty} = Rs ${lineTotal}`;
        });

        const message = [
            'Hello Gana Khana,',
            'New Order Bill:',
            ...itemLines,
            '----------------------',
            `Items Subtotal: Rs ${subtotal}`,
            `Delivery (${km} km @ Rs 50/km): Rs ${deliveryFee}`,
            `Grand Total: Rs ${grandTotal}`
        ].join('\n');

        openWhatsApp(message);
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        miniDetailWindow.classList.remove('open');
        closeHoursModalFn();
        closeMenu();
        closeCart();
    }
});

renderCart();
