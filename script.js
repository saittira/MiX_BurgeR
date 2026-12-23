// Полная база данных товаров с фотографии меню
const productsData = [
    // --- ШАУРМА ---
    { id: 'sh1', category: 'shaurma', name_ru: 'Шаурма классик говядина', name_kg: 'Шаурма классик уй эти', price: 220 },
    { id: 'sh2', category: 'shaurma', name_ru: 'Шаурма классик куриный', name_kg: 'Шаурма классик тоок эти', price: 220 },
    { id: 'sh3', category: 'shaurma', name_ru: 'Шаурма запчённая говядина', name_kg: 'Шаурма запчённая уй эти', price: 240 },
    { id: 'sh4', category: 'shaurma', name_ru: 'Шаурма запчённая куриный', name_kg: 'Шаурма запчённая тоок эти', price: 240 },
    { id: 'sh5', category: 'shaurma', name_ru: 'Шаурма с сыром куриный', name_kg: 'Шаурма с сыром тоок эти', price: 280 },
    { id: 'sh6', category: 'shaurma', name_ru: 'Шаурма с сыром говядина', name_kg: 'Шаурма с сыром уй эти', price: 280 },
    { id: 'sh7', category: 'shaurma', name_ru: 'Шаурма двойной говядина', name_kg: 'Шаурма двойной уй эти', price: 330 },
    { id: 'sh8', category: 'shaurma', name_ru: 'Шаурма тако куриный', name_kg: 'Шаурма тако тоок эти', price: 220 },
    { id: 'sh9', category: 'shaurma', name_ru: 'Шаурма тако говядина', name_kg: 'Шаурма тако уй эти', price: 220 },
    { id: 'sh10', category: 'shaurma', name_ru: 'Мини шаурма говядина', name_kg: 'Мини шаурма уй эти', price: 180 },
    { id: 'sh11', category: 'shaurma', name_ru: 'Мини шаурма куриный', name_kg: 'Мини шаурма тоок эти', price: 180 },
    { id: 'sh12', category: 'shaurma', name_ru: 'Нан кебаб', name_kg: 'Нан кебаб', price: 330 },
    { id: 'sh13', category: 'shaurma', name_ru: 'Нан кебаб 0,5', name_kg: 'Нан кебаб 0,5', price: 175 },

    // --- БУРГЕРЫ ---
    { id: 'bg1', category: 'burgers', name_ru: 'Гамбургер куриный', name_kg: 'Гамбургер тоок эти', price: 160 },
    { id: 'bg2', category: 'burgers', name_ru: 'Гамбургер говядина', name_kg: 'Гамбургер уй эти', price: 160 },
    { id: 'bg3', category: 'burgers', name_ru: 'Бургер классика куриный', name_kg: 'Бургер классика тоок', price: 220 },
    { id: 'bg4', category: 'burgers', name_ru: 'Бургер классика говядина', name_kg: 'Бургер классика уй', price: 220 },
    { id: 'bg5', category: 'burgers', name_ru: 'Бургер XL', name_kg: 'Бургер XL', price: 280 },
    { id: 'bg6', category: 'burgers', name_ru: 'Бургер с яйцами', name_kg: 'Бургер с яйцами', price: 260 },
    { id: 'bg7', category: 'burgers', name_ru: 'Чесночный бургер', name_kg: 'Чесночный бургер', price: 240 },
    { id: 'bg8', category: 'burgers', name_ru: 'Бургер с ананасом', name_kg: 'Бургер с ананасом', price: 270 },
    { id: 'bg9', category: 'burgers', name_ru: 'Острый говядина (Yaprak)', name_kg: 'Острый уй эти (Yaprak)', price: 320 },
    { id: 'bg10', category: 'burgers', name_ru: 'Острый куриный (Yaprak)', name_kg: 'Острый тоок эти (Yaprak)', price: 320 },
    { id: 'bg11', category: 'burgers', name_ru: 'Говядина', name_kg: 'Уй эти', price: 295 },
    { id: 'bg12', category: 'burgers', name_ru: 'Куриный', name_kg: 'Тоок эти', price: 295 },
    { id: 'bg13', category: 'burgers', name_ru: 'Чучук бургер', name_kg: 'Чучук бургер', price: 340 },
    { id: 'bg14', category: 'burgers', name_ru: 'Хот-дог', name_kg: 'Хот-дог', price: 100 },

    // --- ПИЦЦА ---
    { id: 'pz1', category: 'pizza', name_ru: 'Пеперони', name_kg: 'Пеперони', price: 440 },
    { id: 'pz2', category: 'pizza', name_ru: 'Куриный пицца', name_kg: 'Тоок пиццасы', price: 440 },
    { id: 'pz3', category: 'pizza', name_ru: 'Маргарита', name_kg: 'Маргарита', price: 390 },
    { id: 'pz4', category: 'pizza', name_ru: '4 сезона', name_kg: '4 сезон', price: 490 },
    { id: 'pz5', category: 'pizza', name_ru: '4 сыра', name_kg: '4 сыр', price: 490 },
    { id: 'pz6', category: 'pizza', name_ru: 'Мясной', name_kg: 'Эттүү', price: 450 },
    { id: 'pz7', category: 'pizza', name_ru: 'Цезарь', name_kg: 'Цезарь', price: 460 },

    // --- ЗАКУСКИ ---
    { id: 'sn1', category: 'snacks', name_ru: 'Наггетсы 4 шт', name_kg: 'Наггетстер 4 д.', price: 95 },
    { id: 'sn2', category: 'snacks', name_ru: 'Наггетсы 6 шт', name_kg: 'Наггетстер 6 д.', price: 145 },
    { id: 'sn3', category: 'snacks', name_ru: 'Наггетсы 8 шт', name_kg: 'Наггетстер 8 д.', price: 195 },
    { id: 'sn4', category: 'snacks', name_ru: 'Наггетсы 10 шт', name_kg: 'Наггетстер 10 д.', price: 235 },
    { id: 'sn5', category: 'snacks', name_ru: 'Картошка по-деревенски', name_kg: 'Деревенски картошкасы', price: 150 },
    { id: 'sn6', category: 'snacks', name_ru: 'Картофельные шарики', name_kg: 'Картошка топтору', price: 150 },
    { id: 'sn7', category: 'snacks', name_ru: 'Сырные палочки 5 шт', name_kg: 'Сыр таякчалары 5 д.', price: 250 },
    { id: 'sn8', category: 'snacks', name_ru: 'Фри маленький', name_kg: 'Фри кичинекей', price: 95 },
    { id: 'sn9', category: 'snacks', name_ru: 'Фри стандарт', name_kg: 'Фри стандарт', price: 185 },
    { id: 'sn10', category: 'snacks', name_ru: 'Фри большой', name_kg: 'Фри чоң', price: 265 },
    { id: 'sn11', category: 'snacks', name_ru: 'Крылышки 200 гр', name_kg: 'Канаттар 200 гр', price: 159 },
    { id: 'sn12', category: 'snacks', name_ru: 'Крылышки 400 гр', name_kg: 'Канаттар 400 гр', price: 333 },
    { id: 'sn13', category: 'snacks', name_ru: 'Крылышки 600 гр', name_kg: 'Канаттар 600 гр', price: 524 },
    { id: 'sn14', category: 'snacks', name_ru: 'Крылышки 800 гр', name_kg: 'Канаттар 800 гр', price: 634 },
    { id: 'sn15', category: 'snacks', name_ru: 'Крылышки 1 кг', name_kg: 'Канаттар 1 кг', price: 898 },
    { id: 'sn16', category: 'snacks', name_ru: 'Чиккен фри чиз', name_kg: 'Чиккен фри чиз', price: 360 },

    // --- СОУСЫ ---
    { id: 'sc1', category: 'sauces', name_ru: 'Сырный соус', name_kg: 'Сыр соусу', price: 30 },
    { id: 'sc2', category: 'sauces', name_ru: 'Чесночный соус', name_kg: 'Сарымсак соусу', price: 30 },
    { id: 'sc3', category: 'sauces', name_ru: 'Кетчуп', name_kg: 'Кетчуп', price: 30 },
    { id: 'sc4', category: 'sauces', name_ru: 'Халапеньо', name_kg: 'Халапеньо', price: 40 },
    { id: 'sc5', category: 'sauces', name_ru: 'Барбекю соус', name_kg: 'Барбекю соусу', price: 30 },

    // --- НАПИТКИ ---
    { id: 'dr1', category: 'drinks', name_ru: 'BALANCE', name_kg: 'BALANCE', price: 90 },
    { id: 'dr2', category: 'drinks', name_ru: 'FANTA 0.5', name_kg: 'FANTA 0.5', price: 70 },
    { id: 'dr3', category: 'drinks', name_ru: 'FANTA 1л', name_kg: 'FANTA 1л', price: 110 },
    { id: 'dr4', category: 'drinks', name_ru: 'FUSETEA 0.5', name_kg: 'FUSETEA 0.5', price: 70 },
    { id: 'dr5', category: 'drinks', name_ru: 'FUSETEA 1л', name_kg: 'FUSETEA 1л', price: 110 },
    { id: 'dr6', category: 'drinks', name_ru: 'GORILLA', name_kg: 'GORILLA', price: 90 },
    { id: 'dr7', category: 'drinks', name_ru: 'MAXI ЧАЙ', name_kg: 'MAXI ЧАЙ', price: 120 },
    { id: 'dr8', category: 'drinks', name_ru: 'NITRO', name_kg: 'NITRO', price: 80 },
    { id: 'dr9', category: 'drinks', name_ru: 'PEPSI 1л', name_kg: 'PEPSI 1л', price: 110 },
    { id: 'dr10', category: 'drinks', name_ru: 'PEPSI ЖБ', name_kg: 'PEPSI ЖБ', price: 80 },
    { id: 'dr11', category: 'drinks', name_ru: 'PIALA 1.250', name_kg: 'PIALA 1.250', price: 120 },
    { id: 'dr12', category: 'drinks', name_ru: 'SPRITE 1л', name_kg: 'SPRITE 1л', price: 110 },
    { id: 'dr13', category: 'drinks', name_ru: 'ГРУША', name_kg: 'ГРУША', price: 85 },
    { id: 'dr14', category: 'drinks', name_ru: 'КОКА-КОЛА 0.5', name_kg: 'КОКА-КОЛА 0.5', price: 70 },
    { id: 'dr15', category: 'drinks', name_ru: 'КОКА-КОЛА 1л', name_kg: 'КОКА-КОЛА 1л', price: 110 },
    { id: 'dr16', category: 'drinks', name_ru: 'Кофе', name_kg: 'Кофе', price: 50 },
    { id: 'dr17', category: 'drinks', name_ru: 'Лимонад', name_kg: 'Лимонад', price: 80 },
    { id: 'dr18', category: 'drinks', name_ru: 'Мохито', name_kg: 'Мохито', price: 80 },
    { id: 'dr19', category: 'drinks', name_ru: 'СУЛТАН ЧАЙ', name_kg: 'СУЛТАН ЧАЙ', price: 80 },
    { id: 'dr20', category: 'drinks', name_ru: 'Чай', name_kg: 'Чай', price: 20 },
    { id: 'dr21', category: 'drinks', name_ru: 'ЧАЛАП', name_kg: 'ЧАЛАП', price: 60 },

    // --- КОМБО ---
    { id: 'cm1', category: 'combos', name_ru: 'Супер комбо (Фри б., 2 соуса, Pepsi 2л, 4-сыра, 2 класс. бургера, 2 класс. шаурмы, 10 наггетсов)', name_kg: 'Супер комбо топтому', price: 1777 },
    { id: 'cm2', category: 'combos', name_ru: 'Мега комбо (Фьюсти 1л, Пеперони, 2 класс. бургера, карт. шарики, 1 соус)', name_kg: 'Мега комбо топтому', price: 988 },
    { id: 'cm3', category: 'combos', name_ru: 'Мини комбо (Фри стандарт, 1 соус, 2 чалапа, 2 запеч. шаурмы)', name_kg: 'Мини комбо топтому', price: 666 }
];

// Языковой словарь перевода интерфейса
const translations = {
    ru: {
        logo: "MIX BURGER", tags: "БУРГЕРЫ • ШАУРМА • ПИЦЦА", status: "• Открыто · принимаем заказы",
        heroTitle: "Голод? <br><span>MIX BURGER</span> уже жарит.",
        heroDesc: "Сочные бургеры, фирменная шаурма и хрустящая пицца. Закажи онлайн — забери сам или мы привезем.",
        btnMenu: "Открыть меню", btnQr: "QR-код заведения", infoPickup: "Самовывоз", infoDelivery: "Доставка",
        infoWa: "Через WhatsApp", topTitle: "Топ заказ", comboName: "Супер комбо", comboMeta: "Для компании 3–4 чел.",
        menuHeading: "Выбирайте и добавляйте", floatCart: "Корзина", cartTitle: "Ваш заказ",
        btnCheckout: "Оформить заказ", checkoutTitle: "Оформление заказа", pickupAddress: "Заберите заказ по адресу: ул. Жени-Жок, 38г",
        lblAddress: "Адрес доставки *", lblName: "Ваше имя *", lblPhone: "Телефон *", lblComment: "Сказать повару",
        qrTitle: "Оплата по QR", qrInstruction: "Отсканируйте QR-код в приложении банка и переведите сумму заказа. Затем прикрепите фото чека ниже.",
        lblReceipt: "Фото чека об оплате *", uploadBtn: "Загрузить фото чека",
        waNotice: "После нажатия «Отправить заказ» откроется WhatsApp с деталями. Прикрепите туда фото чека вручную и отправьте сообщение.",
        summaryItems: "Позиций", summaryTotal: "Итого", btnSend: "Отправить заказ в WHATSAPP",
        catShaurma: "Шаурма", catBurgers: "Бургеры", catPizza: "Пицца", catSnacks: "Закуски", catSauces: "Соусы", catDrinks: "Напитки", catCombos: "Комбо"
    },
    kg: {
        logo: "MIX BURGER", tags: "БУРГЕРДЕР • ШАУРМА • ПИЦЦА", status: "• Ачык · буйрутма алабыз",
        heroTitle: "Ач калдыңызбы? <br><span>MIX BURGER</span> азыр бышырат.",
        heroDesc: "Ширелүү бургерлер, өзгөчө шаурма... Онлайн буйрутма бериңиз — өзүңүз алып кетиңиз же биз жеткиребиз.",
        btnMenu: "Менюну ачуу", btnQr: "Ишкананын QR-коду", infoPickup: "Өзүңүз алып кетүү", infoDelivery: "Жеткирүү",
        infoWa: "WhatsApp аркылуу", topTitle: "Топ буйрутма", comboName: "Супер комбо", comboMeta: "3–4 кишилик компания үчүн.",
        menuHeading: "Тандаңыз жана кошуңуз", floatCart: "Корзина", cartTitle: "Сиздин буйрутмаңыз",
        btnCheckout: "Буйрутманы тариздөө", checkoutTitle: "Буйрутманы тариздөө", pickupAddress: "Буйрутманы ушул дарек боюнча алыңыз: Жени-Жок көч., 38г",
        lblAddress: "Жеткирүү дареги *", lblName: "Сиздин атыңыз *", lblPhone: "Телефон *", lblComment: "Ашпозчуга билдирүү",
        qrTitle: "QR аркылуу төлөө", qrInstruction: "Банк тиркемесинен QR-кодду сканерлеп, буйрутма суммасын которуңуз. Андан кийин чектин сүрөтүн төмөндө тиркеңиз.",
        lblReceipt: "Төлөм чегинин сүрөтү *", uploadBtn: "Чек сүрөтүн жүктөө",
        waNotice: "«Буйрутманы жөнөтүү» баскычын баскандан кийин WhatsApp маалыматтары менен ачылат. Ал жерге чектин сүрөтүн өзүңүз тиркеп жөнөтүңүз.",
        summaryItems: "Позициялар", summaryTotal: "Жыйынтыгы", btnSend: "Буйрутманы WHATSAPP-ка жөнөтүү",
        catShaurma: "Шаурма", catBurgers: "Бургеры", catPizza: "Пицца", catSnacks: "Закуски", catSauces: "Соусы", catDrinks: "Напитки", catCombos: "Комбо"
    }
};

// Переменные состояния приложения
let currentLanguage = 'ru';
let currentCategory = 'shaurma';
let cart = {}; 
let deliveryMethod = 'pickup'; 
const whatsappPhoneNumber = "996504400448"; 

window.onload = function() {
    renderMenu();
    updateCartUI();
};

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ru' ? 'kg' : 'ru';
    document.getElementById('lang-toggle-btn').innerText = currentLanguage.toUpperCase();
    
    const t = translations[currentLanguage];
    
    document.getElementById('lang-logo').innerText = t.logo;
    document.getElementById('lang-tags').innerText = t.tags;
    document.getElementById('lang-status').innerText = t.status;
    document.getElementById('lang-hero-title').innerHTML = t.heroTitle;
    document.getElementById('lang-hero-desc').innerText = t.heroDesc;
    document.getElementById('lang-btn-menu').innerText = t.btnMenu;
    document.getElementById('lang-btn-qr').innerText = t.btnQr;
    document.getElementById('lang-info-pickup').innerText = t.infoPickup;
    document.getElementById('lang-info-delivery').innerText = t.infoDelivery;
    document.getElementById('lang-info-wa').innerText = t.infoWa;
    document.getElementById('lang-top-title').innerText = t.topTitle;
    document.getElementById('lang-combo-name').innerText = t.comboName;
    document.getElementById('lang-combo-meta').innerText = t.comboMeta;
    document.getElementById('lang-menu-heading').innerText = t.menuHeading;
    document.getElementById('lang-float-cart').innerText = t.floatCart;
    document.getElementById('lang-cart-title').innerText = t.cartTitle;
    document.getElementById('lang-btn-checkout').innerText = t.btnCheckout;
    document.getElementById('lang-checkout-title').innerText = t.checkoutTitle;
    document.getElementById('lang-pickup-address').innerText = t.pickupAddress;
    document.getElementById('lang-lbl-address').innerText = t.lblAddress;
    document.getElementById('lang-lbl-name').innerText = t.lblName;
    document.getElementById('lang-lbl-phone').innerText = t.lblPhone;
    document.getElementById('lang-lbl-comment').innerText = t.lblComment;
    
    document.getElementById('lang-summary-items').innerText = t.summaryItems;
    document.getElementById('lang-summary-total').innerText = t.summaryTotal;
    document.getElementById('lang-btn-send').innerText = t.btnSend;
    
    document.getElementById('cat-shaurma').innerText = t.catShaurma;
    document.getElementById('cat-burgers').innerText = t.catBurgers;
    document.getElementById('cat-pizza').innerText = t.catPizza;
    document.getElementById('cat-snacks').innerText = t.catSnacks;
    document.getElementById('cat-sauces').innerText = t.catSauces;
    document.getElementById('cat-drinks').innerText = t.catDrinks;
    document.getElementById('cat-combos').innerText = t.catCombos;

    renderMenu();
    renderCartModal();
}

function scrollToMenu() {
    document.getElementById('menu-anchor').scrollIntoView({ behavior: 'smooth' });
}

function switchCategory(catName, btnElement) {
    currentCategory = catName;
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    renderMenu();
}

function renderMenu() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    
    const filtered = productsData.filter(p => p.category === currentCategory);
    
    filtered.forEach(p => {
        const count = cart[p.id] || 0;
        const name = currentLanguage === 'ru' ? p.name_ru : p.name_kg;
        
        let actionHTML = '';
        if (count === 0) {
            actionHTML = `<div class="stepper"><button class="add-btn-init" onclick="changeItemCount('${p.id}', 1)">+</button></div>`;
        } else {
            actionHTML = `
                <div class="stepper">
                    <button onclick="changeItemCount('${p.id}', -1)">-</button>
                    <span class="count">${count}</span>
                    <button onclick="changeItemCount('${p.id}', 1)">+</button>
                </div>
            `;
        }

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="prod-info">
                <h4>${name}</h4>
                <div class="price">${p.price}</div>
            </div>
            <div class="prod-actions">
                ${actionHTML}
            </div>
        `;
        container.appendChild(card);
    });
}

function changeItemCount(id, change) {
    if (!cart[id]) cart[id] = 0;
    cart[id] += change;
    if (cart[id] <= 0) delete cart[id];
    
    updateCartUI();
    renderMenu();
    renderCartModal();
}

function updateCartUI() {
    let totalCount = 0;
    let totalPrice = 0;

    for (let id in cart) {
        const prod = productsData.find(p => p.id === id);
        if (prod) {
            totalCount += cart[id];
            totalPrice += prod.price * cart[id];
        }
    }

    const badge = document.getElementById('cart-badge');
    if (totalCount > 0) {
        badge.innerText = totalCount;
        badge.style.display = 'block';
    } else {
        badge.style.display = 'none';
    }

    const floatCart = document.getElementById('floating-cart');
    if (totalCount > 0) {
        floatCart.style.display = 'flex';
        document.getElementById('floating-count').innerText = totalCount;
        document.getElementById('floating-total').innerText = totalPrice + ' С';
    } else {
        floatCart.style.display = 'none';
    }

    document.getElementById('cart-modal-total').innerText = totalPrice + ' С';
    document.getElementById('checkout-count-display').innerText = totalCount;
    document.getElementById('checkout-total-display').innerText = totalPrice + ' С';
}

function openCartModal() {
    document.getElementById('cart-modal').style.display = 'flex';
    renderCartModal();
}

function openCheckoutModal() {
    closeModal('cart-modal');
    document.getElementById('checkout-modal').style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function renderCartModal() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';
    
    let hasItems = false;

    for (let id in cart) {
        hasItems = true;
        const p = productsData.find(prod => prod.id === id);
        const name = currentLanguage === 'ru' ? p.name_ru : p.name_kg;
        const count = cart[id];

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div>
                <div style="font-weight:700; font-size:14px; margin-bottom:4px;">${name}</div>
                <div style="color:var(--accent-color); font-weight:bold; font-size:14px;">${p.price * count} С</div>
            </div>
            <div class="cart-item-actions">
                <div class="stepper">
                    <button onclick="changeItemCount('${id}', -1)">-</button>
                    <span class="count">${count}</span>
                    <button onclick="changeItemCount('${id}', 1)">+</button>
                </div>
                <button class="trash-btn" onclick="removeItemCompletely('${id}')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </div>
        `;
        container.appendChild(row);
    }

    if (!hasItems) {
        container.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:20px 0;">${currentLanguage === 'ru' ? 'Корзина пуста' : 'Корзина бош'}</p>`;
    }
}

function removeItemCompletely(id) {
    delete cart[id];
    updateCartUI();
    renderMenu();
    renderCartModal();
}

function setDeliveryMethod(method) {
    deliveryMethod = method;
    if (method === 'pickup') {
        document.getElementById('tab-pickup').classList.add('active');
        document.getElementById('tab-delivery').classList.remove('active');
        document.getElementById('pickup-info').style.display = 'flex';
        document.getElementById('address-field').style.display = 'none';
    } else {
        document.getElementById('tab-pickup').classList.remove('active');
        document.getElementById('tab-delivery').classList.add('active');
        document.getElementById('pickup-info').style.display = 'none';
        document.getElementById('address-field').style.display = 'block';
    }
}

function sendOrderToWhatsApp() {
    const name = document.getElementById('input-name').value.trim();
    const phone = document.getElementById('input-phone').value.trim();
    const address = document.getElementById('input-address').value.trim();
    const comment = document.getElementById('input-comment').value.trim();

    if (!name || phone === "+996 ") {
        alert(currentLanguage === 'ru' ? "Пожалуйста, заполните имя и номер телефона!" : "Сураныч, атыңызды жана телефон номериңизди толтуруңуз!");
        return;
    }

    if (deliveryMethod === 'delivery' && !address) {
        alert(currentLanguage === 'ru' ? "Укажите адрес доставки!" : "Жеткирүү дарегин көрсөтүңүз!");
        return;
    }

    let message = `*Новый заказ в MIX BURGER* 🍔\n\n`;
    message += `👤 *Имя:* ${name}\n`;
    message += `📞 *Телефон:* ${phone}\n`;
    message += `📦 *Тип получения:* ${deliveryMethod === 'pickup' ? 'Самовывоз' : 'Доставка'}\n`;
    
    if (deliveryMethod === 'delivery') {
        message += `📍 *Адрес:* ${address}\n`;
    }
    if (comment) {
        message += `👨‍🍳 *Комментарий повару:* ${comment}\n`;
    }
    
    message += `\n🛒 *Позиции заказа:*\n`;
    
    let totalPrice = 0;
    for (let id in cart) {
        const p = productsData.find(prod => prod.id === id);
        const count = cart[id];
        const itemTotal = p.price * count;
        totalPrice += itemTotal;
        message += `• ${p.name_ru} x${count} (${itemTotal} С)\n`;
    }

    message += `\n💰 *Итого к оплате:* ${totalPrice} С\n`;

    const encodedText = encodeURIComponent(message);
    const waLink = `https://api.whatsapp.com/send?phone=${whatsappPhoneNumber}&text=${encodedText}`;
    
    window.open(waLink, '_blank');
}