let products = [];
let cart = [];
let isAr = true;
let activeP = null;
let selectedColorImg = "";
let selectedSize = ""; 

const i18n = {
    ar: {
        lang: "English", 
        search: "ابحث عن منتج...", 
        clothes: "ملابس", 
        shoes: "أحذية", 
        bags: "حقائب", 
        jewelry: "مجوهرات", 
        acc: "إكسسوارات", 
        all: "الكل", 
        add: "إضافة إلى حقيبة التسوق",
        ship: "ثمن التوصيل: 30 MAD", 
        total: "الإجمالي:", 
        cart: "حقيبة التسوق", 
        form: "بيانات الشحن",
        name: "الاسم الكامل", 
        email: "البريد الإلكتروني (Gmail)", // المضافة حديثاً
        phone: "رقم الهاتف",               // المضافة حديثاً
        city: "المدينة", 
        street: "العنوان بالضبط", 
        order: "تأكيد وإرسال الطلب",
        sim: "منتجات قد تعجبك", 
        descT: "مواصفات المنتج:", 
        colorL: "اختر اللون:", 
        descText: "جودة ممتازة (Premium Quality)، خامات مختارة بعناية، مقاوم للبهتان والتلف، تصميم حصري لمتجرنا.",
        added: "تمت الإضافة للسلة!", 
        empty: "السلة فارغة!", 
        success: "تم إرسال طلبك بنجاح!",
        sizeLabel: "اختر المقاس:",
        selectSizeErr: "المرجو اختيار المقاس أولاً",
        emailErr: "يرجى إدخال بريد Gmail صحيح (example@gmail.com)",
        f_guarantee: "جودة أصلية 100%", 
        f_delivery: "توصيل سريع", 
        f_payment: "دفع آمن",
        f_follow: "تابعونا على", 
        f_about: "وجهتكم الأولى للأناقة والفخامة الكورية في المغرب."
    },
    en: {
        lang: "عربي", 
        search: "Search products...", 
        clothes: "Clothes", 
        shoes: "Shoes", 
        bags: "Bags", 
        jewelry: "Jewelry", 
        acc: "Accessories", 
        all: "All", 
        add: "Add to Shopping Bag",
        ship: "Shipping Fee: 30 MAD", 
        total: "Total:", 
        cart: "Shopping Bag", 
        form: "Shipping Details",
        name: "Full Name", 
        email: "Email Address (Gmail)", // المضافة حديثاً
        phone: "Phone Number",          // المضافة حديثاً
        city: "City", 
        street: "Exact Address", 
        order: "Confirm & Send Order",
        sim: "You May Also Like", 
        descT: "Product Specifications:", 
        colorL: "Select Color:",
        descText: "Premium Quality, carefully selected materials, durable and fade-resistant, exclusive design.",
        added: "Added to bag!", 
        empty: "Your bag is empty!", 
        success: "Order sent successfully!",
        sizeLabel: "Select Size:",
        selectSizeErr: "Please select a size first",
        emailErr: "Please enter a valid Gmail address (example@gmail.com)",
        f_guarantee: "100% Authentic Quality", 
        f_delivery: "Fast Delivery", 
        f_payment: "Secure Payment",
        f_follow: "Follow Us", 
        f_about: "Your first destination for Korean elegance and luxury in Morocco."
    }
};

function init() {
    const cats = ['clothes', 'shoes', 'bags', 'jewelry', 'acc'];
    cats.forEach(c => {
        for(let i=1; i<=30; i++) {
            products.push({
                id: c+i, cat: c,
                nameAr: `${i18n.ar[c]} موديل #${i}`,
                nameEn: `${i18n.en[c]} Model #${i}`,
                price: 150 + (i*25),
                img: `https://picsum.photos/500/700?random=${c}${i}`
            });
        }
    });
    render();
}

function toggleLang() {
    isAr = !isAr;
    const lang = isAr ? 'ar' : 'en';
    document.body.className = isAr ? "" : "en-mode";
    document.getElementById('cName').placeholder = i18n[lang].name;
document.getElementById('cEmail').placeholder = i18n[lang].email;
document.getElementById('cPhone').placeholder = i18n[lang].phone;
document.getElementById('cCity').placeholder = i18n[lang].city;
document.getElementById('cStreet').placeholder = i18n[lang].street;
    
    document.getElementById('langBtn').innerText = i18n[lang].lang;
    document.getElementById('searchInput').placeholder = i18n[lang].search;
    document.getElementById('addBtn').innerText = i18n[lang].add;
    document.getElementById('shipTxt').innerText = i18n[lang].ship;
    document.getElementById('totalTxt').innerText = i18n[lang].total;
    document.getElementById('cartH').innerText = i18n[lang].cart;
    document.getElementById('formH').innerText = i18n[lang].form;
    document.getElementById('orderBtn').innerText = i18n[lang].order;
    document.getElementById('simH').innerText = i18n[lang].sim;
    document.getElementById('descTitle').innerText = i18n[lang].descT;
    document.getElementById('colorLabel').innerText = i18n[lang].colorL;
    document.getElementById('mDesc').innerText = i18n[lang].descText;
    
    // التعديل 1: ترجمة كلمة "اختر المقاس" في الواجهة عند التبديل
    if(document.getElementById('sizeLabel')) {
        document.getElementById('sizeLabel').innerText = i18n[lang].sizeLabel;
    }

    document.getElementById('f_guarantee').innerText = i18n[lang].f_guarantee;
    document.getElementById('f_delivery').innerText = i18n[lang].f_delivery;
    document.getElementById('f_payment').innerText = i18n[lang].f_payment;
    document.getElementById('f_follow').innerText = i18n[lang].f_follow;
    document.getElementById('footer_about').innerText = i18n[lang].f_about;

    ['all','clothes','shoes','bags','jewelry','acc'].forEach(id => {
        document.getElementById('cat_'+id).innerText = i18n[lang][id];
    });

    render();
}

function render(data = products) {
    const grid = document.getElementById('mainGrid');
    grid.innerHTML = data.map(p => `
        <div class="product-card" onclick="openProduct('${p.id}')">
            <img src="${p.img}">
            <h3>${isAr ? p.nameAr : p.nameEn}</h3>
            <p><b>${p.price} MAD</b></p>
        </div>
    `).join('');
}

function openProduct(id) {
    activeP = products.find(x => x.id === id);
    if (!activeP) return;

    selectedColorImg = activeP.img;
    selectedSize = ""; 
    
    document.getElementById('mImg').src = activeP.img;
    document.getElementById('mTitle').innerText = isAr ? activeP.nameAr : activeP.nameEn;
    document.getElementById('mPrice').innerText = activeP.price + " MAD";
    
    // تحديث ترجمة العنوان فور فتح المودال
    document.getElementById('sizeLabel').innerText = isAr ? i18n.ar.sizeLabel : i18n.en.sizeLabel;

    // التعديل 3: إخفاء المقاس للحقائب والإكسسوارات فقط
    const sizeSection = document.getElementById('sizeSection'); // تأكد أن لديك div بهذا ID يضم عنوان المقاس والخيارات
    const sizeOptions = document.getElementById('sizeOptions');
    
    if (activeP.cat === 'bags' || activeP.cat === 'acc') {
        sizeSection.style.display = 'none';
        selectedSize = "N/A"; // لا يحتاج مقاس
    } else {
        sizeSection.style.display = 'block';
        let sizes = [];
        if (activeP.cat === 'shoes') sizes = ['37', '38', '39', '40', '41', '42'];
        else if (activeP.cat === 'clothes') sizes = ['S', 'M', 'L', 'XL', 'XXL', '3XL'];
        else if (activeP.cat === 'jewelry') sizes = ['5', '6', '7', '8', '9'];

        sizeOptions.innerHTML = sizes.map(s => `
            <button class="size-btn" onclick="selectSize('${s}', this)">${s}</button>
        `).join('');
    }

    const colors = [activeP.img, `https://picsum.photos/500/700?random=${id}1`, `https://picsum.photos/500/700?random=${id}2` ];
    document.getElementById('colorThumbs').innerHTML = colors.map((img, idx) => `
        <img src="${img}" class="${idx===0?'active-thumb':''}" onclick="changeColor('${img}', this)">
    `).join('');

    const rel = products.filter(x => x.cat === activeP.cat && x.id !== id).slice(0, 15);
    document.getElementById('relatedGrid').innerHTML = rel.map(p => `
        <div class="product-card" onclick="openProduct('${p.id}')">
            <img src="${p.img}">
            <h3>${isAr ? p.nameAr : p.nameEn}</h3>
            <p><b>${p.price} MAD</b></p>
        </div>
    `).join('');

    document.getElementById('pModal').style.display = 'block';
    document.getElementById('pModal').scrollTo({ top: 0, behavior: 'smooth' });
}

function selectSize(size, btn) {
    selectedSize = size;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active-size'));
    btn.classList.add('active-size');
}

function changeColor(src, el) {
    selectedColorImg = src;
    document.getElementById('mImg').src = src;
    document.querySelectorAll('.thumb-container img').forEach(i => i.classList.remove('active-thumb'));
    el.classList.add('active-thumb');
}

function addToCart() {
    // تحقق من اختيار المقاس للأقسام التي تتطلب مقاساً
    if ((activeP.cat !== 'bags' && activeP.cat !== 'acc') && selectedSize === "") {
        showToast(isAr ? i18n.ar.selectSizeErr : i18n.en.selectSizeErr);
        return;
    }

    // التعديل 2: إضافة المقاس المختار لبيانات المنتج في السلة
    cart.push({ ...activeP, finalImg: selectedColorImg, chosenSize: selectedSize });
    document.getElementById('cartBadge').innerText = cart.length;
    showToast(isAr ? i18n.ar.added : i18n.en.added);
    closeModal();
}

function removeFromCart(index) {
    cart.splice(index, 1); // يقوم بحذف المنتج من القائمة بناءً على ترتيبه
    document.getElementById('cartBadge').innerText = cart.length; // تحديث الرقم الأحمر فوق السلة
    
    if (cart.length === 0) {
        closeCart(); // إغلاق السلة إذا أصبحت فارغة
    } else {
        openCart(); // إعادة عرض السلة لتحديث القائمة والسعر
    }
}

function openCart() {
    if(cart.length === 0) return alert(isAr ? i18n.ar.empty : i18n.en.empty);
    const list = document.getElementById('cartList');
    const lang = isAr ? 'ar' : 'en';

    list.innerHTML = cart.map((i, index) => {
        let sizeDisplay = (i.chosenSize && i.chosenSize !== "N/A") ? ` [${i.chosenSize}]` : "";
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid #eee;">
                <span>• ${isAr ? i.nameAr : i.nameEn}${sizeDisplay} - ${i.price} MAD</span>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color:#ff4d4d; cursor:pointer;">
                    <i class="fas fa-trash"></i> </button>
            </div>
        `;
    }).join('');

    const subtotal = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('totalVal').innerText = subtotal + 30;
    document.getElementById('cartModal').style.display = 'block';
}

function submitOrder() {
    const name = document.getElementById('cName').value;
    const email = document.getElementById('cEmail').value.trim().toLowerCase();
    const phone = document.getElementById('cPhone').value;
    const city = document.getElementById('cCity').value;
    const street = document.getElementById('cStreet').value;

    // 1. التحقق من ملء كافة البيانات (تظهر باللون الأحمر ❌)
    if (!name || !email || !phone || !city) {
        showToast(isAr ? "يرجى ملء كافة البيانات" : "Please fill in all details", 'error');
        return;
    }

    // 2. التحقق من الجيميل (تظهر باللون الأحمر ❌)
    if (!email.endsWith('@gmail.com')) {
        showToast(isAr ? "يرجى إدخال بريد Gmail صحيح (example@gmail.com)" : "Please enter a valid Gmail address", 'error');
        return;
    }

    // 3. تجهيز تفاصيل المنتجات والمقاسات
    let orderDetails = cart.map(i => {
        let s = (i.chosenSize && i.chosenSize !== "N/A") ? ` (${i.chosenSize})` : "";
        return `${isAr ? i.nameAr : i.nameEn}${s} - ${i.price} MAD`;
    }).join(' + ');
    
    const total = cart.reduce((s, i) => s + i.price, 0) + 30;
    const finalOrderString = orderDetails + " | الإجمالي: " + total + " MAD";

    // 4. إرسال البيانات إلى Google Form
    const formURL = "https://docs.google.com/forms/d/e/1FAIpQLSemKhPRx0Ll3PPLkJ33aYIW6aiHqLrtDNAiufyP2PPvFOOm7Q/formResponse";
    const formData = new FormData();
    
    formData.append('entry.187544497', name);           
    formData.append('entry.172351813', email);          
    formData.append('entry.156429197', phone);          
    formData.append('entry.1585682956', city + " - " + street); 
    formData.append('entry.1614010230', finalOrderString);       

    fetch(formURL, { method: 'POST', mode: 'no-cors', body: formData })
    .then(() => {
        // عند النجاح (تظهر باللون الأسود والأيقونة ✅)
        showToast(isAr ? "شكراً لك! تم استلام طلبك بنجاح." : "Thank you! Your order has been received.");
        cart = [];
        document.getElementById('cartBadge').innerText = 0;
        closeCart();
        
        // تأخير بسيط لإعادة التحميل لكي يرى المستخدم الرسالة
        setTimeout(() => window.location.reload(), 2000);
    })
    .catch(error => {
        showToast(isAr ? "خطأ في الإرسال، حاول ثانية" : "Submission error, try again", 'error');
        console.error(error);
    });
}

function runSearch() {
    const v = document.getElementById('searchInput').value.toLowerCase();
    render(products.filter(p => (isAr?p.nameAr:p.nameEn).toLowerCase().includes(v)));
}

function filterData(c, el) {
    document.querySelectorAll('.cat-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
    render(c === 'all' ? products : products.filter(p => p.cat === c));
}

// دالة التنبيه المطورة: تستقبل النص ونوع التنبيه (success أو error)
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    
    // اختيار الأيقونة واللون بناءً على النوع
    const icon = type === 'success' ? '✅' : '❌';
    const bgColor = type === 'success' ? '#1a1a1a' : '#e74c3c'; // أسود للنجاح وأحمر للخطأ

    toast.innerHTML = `<span style="margin-left:10px;">${icon}</span> ${message}`;
    
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        backgroundColor: bgColor,
        color: '#fff',
        padding: '12px 30px',
        borderRadius: '50px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        zIndex: '10000',
        fontSize: '15px',
        opacity: '0',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    });

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 100);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function closeModal() { document.getElementById('pModal').style.display = 'none'; }
function closeCart() { document.getElementById('cartModal').style.display = 'none'; }

init();