
/* =========================================
   SO PIZZA - DYNAMIC MENU + SUPABASE
========================================= */

// أرقام استقبال الطلبات
const whatsappNumbers = [
  "201126729988",
  "201044697805"
];

// الأقسام الافتراضية في حالة تعذر قراءة جدول الأقسام
const fallbackCategories = [
  { slug: "pizza", name: "البيتزا", sort_order: 1 },
  { slug: "additions", name: "الإضافات", sort_order: 2 },
  { slug: "appetizers", name: "المقبلات", sort_order: 3 },
  { slug: "potatoes", name: "البطاطس", sort_order: 4 },
  { slug: "sauces", name: "الصوصات", sort_order: 5 },
  { slug: "drinks", name: "المشروبات", sort_order: 6 }
];

let categories = [];
let products = [];
let promotions = [];
let cart = [];
let usingFallback = false;

// المنتجات القديمة - للعرض مؤقتًا إذا كانت قاعدة البيانات فارغة
const fallbackProducts = [
  // البيتزا
  { name: "ميكس جبن", category: "pizza", medium_price: 190, large_price: 220, image: "Images/بيتزا ميكس جبن.jpg" },
  { name: "خضراوات", category: "pizza", medium_price: 180, large_price: 220, image: "Images/بيتزا خضروات.jpg" },
  { name: "مارجريتا", category: "pizza", medium_price: 150, large_price: 180, image: "Images/بيتزا مارجريتا.jpg" },
  { name: "برجر لحم", category: "pizza", medium_price: 210, large_price: 250, image: "Images/بيتزا برجر لحم.webp" },
  { name: "هوت دوج", category: "pizza", medium_price: 180, large_price: 220, image: "Images/بيتزا هوت دوج.jpg" },
  { name: "سوبريم", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا سوبريم.jpg" },
  { name: "ميكس فراخ", category: "pizza", medium_price: 230, large_price: 270, image: "Images/بيتزا ميكس فراخ.jpg" },
  { name: "بيستو", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا بيستو.webp" },
  { name: "بسطرمة", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا بسطرمة.jpg" },
  { name: "بسطرمة كيري", category: "pizza", medium_price: 260, large_price: 300, image: "Images/بيتزا بسطرمة كيري .jpg" },
  { name: "سجق", category: "pizza", medium_price: 200, large_price: 240, image: "Images/بيتزا سجق.jpg" },
  { name: "سجق كيري", category: "pizza", medium_price: 255, large_price: 295, image: "Images/بيتزا سجق كيري.jpg" },
  { name: "سلامي", category: "pizza", medium_price: 190, large_price: 230, image: "Images/بيتزا سلامي.jpg" },
  { name: "تشيكن رانش", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا تشيكن رانش.jpg" },
  { name: "تشيكن باربكيو", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا تشكين باربيكيو .jpg" },
  { name: "كرسبي", category: "pizza", medium_price: 220, large_price: 260, image: "Images/بيتزا كرسبي.jpg" },
  { name: "تونة", category: "pizza", medium_price: 220, large_price: 270, image: "Images/بيتزا تونه.jpg" },
  { name: "سي فود", category: "pizza", price: 400, image: "Images/بيتزا سي فود.jpg" },

  // الإضافات
  { name: "موتزاريلا", category: "additions", price: 40 },
  { name: "ريكفورد", category: "additions", price: 50 },
  { name: "كيري", category: "additions", price: 50 },
  { name: "رومي أو شيدر", category: "additions", price: 30 },
  { name: "مشروم", category: "additions", price: 30 },
  { name: "فراخ", category: "additions", price: 40 },
  { name: "لحم", category: "additions", price: 40 },
  { name: "جمبري", category: "additions", price: 80 },
  { name: "أصابع كابوريا", category: "additions", price: 80 },
  { name: "خضروات", category: "additions", price: 20 },

  // المقبلات
  { name: "أصابع موتزاريلا", category: "appetizers", price: 70 },
  { name: "استربس", category: "appetizers", price: 130 },
  { name: "حلقات بصل", category: "appetizers", price: 40 },
  { name: "خيار مخلل", category: "appetizers", price: 15 },
  { name: "هالبينو", category: "appetizers", price: 15 },
  { name: "كلو سلو", category: "appetizers", price: 30 },

  // البطاطس
  { name: "بطاطس سادة", category: "potatoes", price: 50 },
  { name: "بطاطس جامبو سادة", category: "potatoes", price: 85 },
  { name: "بطاطس جبنة", category: "potatoes", price: 70 },
  { name: "بطاطس جامبو جبنة", category: "potatoes", price: 110 },
  { name: "بطاطس فرايد تشيكن", category: "potatoes", price: 130 },

  // الصوصات
  { name: "سويت تشيلي", category: "sauces", price: 40 },
  { name: "هوت صوص", category: "sauces", price: 15 },
  { name: "كاتشب", category: "sauces", price: 15 },
  { name: "باربيكيو", category: "sauces", price: 20 },
  { name: "شيدر", category: "sauces", price: 25 },
  { name: "رانش", category: "sauces", price: 25 },

  // المشروبات
  { name: "مياه", category: "drinks", price: 10 },
  { name: "مشروب غازي", category: "drinks", price: 25 }
];

// تنسيق السعر
const formatPrice = price =>
  `${Number(price || 0).toFixed(0)} جنيه`;

// حماية النصوص قبل عرضها في HTML
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// تحويل slug إلى قيمة آمنة للاستخدام في IDs
function safeSlug(value) {
  return String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "-");
}

function getCategoryContainerId(slug) {
  return `products-${safeSlug(slug)}`;
}

// تحويل بيانات المنتج لشكل موحد
function normalizeProduct(product) {
  const numberOrNull = value =>
    value === null || value === undefined || value === ""
      ? null
      : Number(value);

  return {
    ...product,
    price: numberOrNull(product.price),
    medium_price: numberOrNull(product.medium_price),
    large_price: numberOrNull(product.large_price),
    offer_price: numberOrNull(product.offer_price),
    offer_medium_price: numberOrNull(product.offer_medium_price),
    offer_large_price: numberOrNull(product.offer_large_price),
    available: product.available !== false,
    offer_active: product.offer_active === true
  };
}

// تحميل الأقسام من Supabase
async function loadCategories() {
  try {
    const { data, error } = await supabaseClient
      .from("categories")
      .select("*")
      .eq("active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

    if (error) throw error;

    categories = (data || []).filter(
      category => category.slug && category.name
    );

  } catch (error) {
    console.error("Categories loading error:", error);
    categories = [...fallbackCategories];
  }

  renderCategoryLayout();
}

// إنشاء روابط الأقسام وأماكن المنتجات
function renderCategoryLayout() {
  const nav = document.getElementById("categoryNav");
  const sectionsContainer = document.getElementById("dynamicMenuSections");

  if (!nav || !sectionsContainer) return;

  if (categories.length === 0) {
    nav.innerHTML = "";
    sectionsContainer.innerHTML =
      '<p class="menu-loading">لا توجد أقسام متاحة حاليًا.</p>';
    return;
  }

  nav.innerHTML = categories.map(category => {
    const slug = safeSlug(category.slug);

    return `
      <a class="category-link" href="#category-${slug}">
        ${escapeHTML(category.name)}
      </a>
    `;
  }).join("");

  sectionsContainer.innerHTML = categories.map(category => {
    const slug = safeSlug(category.slug);
    const containerId = getCategoryContainerId(category.slug);

    return `
      <section class="menu-section" id="category-${slug}">
        <div class="section-heading">
          <span>SO PIZZA</span>
          <h2>${escapeHTML(category.name)}</h2>
        </div>

        <div class="products-grid" id="${containerId}">
          <p>جاري تحميل المنتجات...</p>
        </div>
      </section>
    `;
  }).join("");
}

// تحميل المنتجات من Supabase
async function loadProducts(showErrorAlert = false) {
  try {
    const { data, error } = await supabaseClient
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;

    if (data && data.length > 0) {
      products = data.map(normalizeProduct);
      usingFallback = false;
    } else {
      products = fallbackProducts.map((product, index) => ({
        ...product,
        id: `fallback-${index}`,
        available: true,
        offer_active: false
      }));

      usingFallback = true;
    }

    renderAllProducts();

  } catch (error) {
    console.error("Products loading error:", error);

    products = fallbackProducts.map((product, index) => ({
      ...product,
      id: `fallback-${index}`,
      available: true,
      offer_active: false
    }));

    usingFallback = true;
    renderAllProducts();

    if (showErrorAlert) {
      alert("تعذر الاتصال بقاعدة البيانات. يتم عرض المنيو المحفوظ مؤقتًا.");
    }
  }
}

// تحميل العروض المستقلة
async function loadPromotions() {
  const section = document.getElementById("offersSection");
  const container = document.getElementById("promotions-list");

  if (!section || !container) return;

  try {
    const { data, error } = await supabaseClient
      .from("promotions")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    promotions = data || [];
    renderPromotions();

  } catch (error) {
    console.error("Promotions loading error:", error);
    promotions = [];
    renderPromotions();
  }
}

// عرض العروض
function renderPromotions() {
  const section = document.getElementById("offersSection");
  const container = document.getElementById("promotions-list");

  if (!section || !container) return;

  if (promotions.length === 0) {
    section.style.display = "none";
    container.innerHTML = "";
    return;
  }

  section.style.display = "block";

  container.innerHTML = promotions.map(promotion => {
    const image = promotion.image
      ? `
        <img
          class="product-image"
          src="${escapeHTML(promotion.image)}"
          alt="${escapeHTML(promotion.title)}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
      `
      : "";

    let priceHTML = "";

    if (promotion.price !== null && promotion.price !== undefined) {
      priceHTML = `
        <strong class="offer-price">
          ${formatPrice(promotion.price)}
        </strong>
      `;
    } else if (promotion.price_label) {
      priceHTML = `<strong>${escapeHTML(promotion.price_label)}</strong>`;
    }

    return `
      <article class="product-card promotion-card">
        ${image}

        <div class="product-info">
          <h3>${escapeHTML(promotion.title)}</h3>

          ${
            promotion.description
              ? `<p>${escapeHTML(promotion.description)}</p>`
              : ""
          }

          ${
            priceHTML
              ? `<div class="simple-product-price">${priceHTML}</div>`
              : ""
          }
        </div>
      </article>
    `;
  }).join("");
}

// تحديد السعر الفعلي بعد الخصم
function getProductPrice(product, size = "") {
  if (size === "وسط") {
    if (product.offer_active && product.offer_medium_price != null) {
      return product.offer_medium_price;
    }

    return product.medium_price;
  }

  if (size === "كبير") {
    if (product.offer_active && product.offer_large_price != null) {
      return product.offer_large_price;
    }

    return product.large_price;
  }

  if (product.offer_active && product.offer_price != null) {
    return product.offer_price;
  }

  return product.price;
}

// عرض السعر مع الخصم
function renderPrice(product, size = "") {
  const original = size === "وسط"
    ? product.medium_price
    : size === "كبير"
      ? product.large_price
      : product.price;

  const current = getProductPrice(product, size);

  if (current == null || !Number.isFinite(Number(current))) {
    return "";
  }

  if (
    product.offer_active &&
    original != null &&
    Number(current) < Number(original)
  ) {
    return `
      <span class="old-price">${formatPrice(original)}</span>
      <strong class="offer-price">${formatPrice(current)}</strong>
    `;
  }

  return `<strong>${formatPrice(current)}</strong>`;
}

// إنشاء زر إضافة للسلة
function renderAddButton(product, size = "") {
  if (!product.available) {
    return `
      <button class="add-product-btn" disabled>
        خلصان حاليًا
      </button>
    `;
  }

  const price = getProductPrice(product, size);

  if (price == null || !Number.isFinite(Number(price))) {
    return "";
  }

  return `
    <button
      class="add-product-btn"
      data-add-product="${escapeHTML(product.id)}"
      data-size="${escapeHTML(size)}"
    >
      + ${size ? `أضف ${size}` : "أضف للسلة"}
    </button>
  `;
}

// عرض صورة المنتج
function renderProductImage(product) {
  if (!product.image) return "";

  return `
    <img
      class="product-image"
      src="${escapeHTML(product.image)}"
      alt="${escapeHTML(product.name)}"
      loading="lazy"
      onerror="this.style.display='none'"
    >
  `;
}

// عرض منتجات البيتزا
function renderPizza(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const pizzas = products.filter(
    product => product.category === "pizza"
  );

  container.innerHTML = pizzas.map(pizza => {
    const hasSizes =
      pizza.medium_price != null &&
      pizza.large_price != null;

    const availability = pizza.available
      ? ""
      : '<span class="sold-out-label">خلصان</span>';

    if (!hasSizes) {
      return `
        <article class="product-card ${!pizza.available ? "sold-out" : ""}">
          ${renderProductImage(pizza)}

          <div class="product-info">
            <h3>${escapeHTML(pizza.name)}</h3>

            ${availability}

            <div class="simple-product-price">
              ${renderPrice(pizza)}
            </div>

            ${renderAddButton(pizza)}
          </div>
        </article>
      `;
    }

    return `
      <article class="product-card ${!pizza.available ? "sold-out" : ""}">
        ${renderProductImage(pizza)}

        <div class="product-info">
          <h3>${escapeHTML(pizza.name)}</h3>

          ${availability}

          <div class="product-prices">

            <div class="price-row">
              <span>وسط</span>
              <span>${renderPrice(pizza, "وسط")}</span>
            </div>

            ${renderAddButton(pizza, "وسط")}

            <div class="price-row">
              <span>كبير</span>
              <span>${renderPrice(pizza, "كبير")}</span>
            </div>

            ${renderAddButton(pizza, "كبير")}

          </div>
        </div>
      </article>
    `;
  }).join("");
}

// عرض المنتجات العادية
function renderSimpleProducts(category, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const categoryProducts = products.filter(
    product => product.category === category
  );

  container.innerHTML = categoryProducts.map(product => `
    <article class="product-card ${!product.available ? "sold-out" : ""}">

      ${renderProductImage(product)}

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>

        ${product.available ? "" : '<span class="sold-out-label">خلصان</span>'}

        <div class="simple-product-price">
          ${renderPrice(product)}
        </div>

        ${renderAddButton(product)}
      </div>

    </article>
  `).join("");
}

// عرض كل الأقسام حسب ترتيبها في قاعدة البيانات
function renderAllProducts() {
  categories.forEach(category => {
    const containerId = getCategoryContainerId(category.slug);

    if (category.slug === "pizza") {
      renderPizza(containerId);
    } else {
      renderSimpleProducts(category.slug, containerId);
    }
  });

  updateCart();
}

// إضافة منتج للسلة
function addToCart(productId, size = "") {
  const product = products.find(
    item => String(item.id) === String(productId)
  );

  if (!product) return;

  if (!product.available) {
    alert("المنتج خلصان حاليًا.");
    return;
  }

  const price = getProductPrice(product, size);

  if (price == null || !Number.isFinite(Number(price))) {
    alert("سعر المنتج غير متاح.");
    return;
  }

  const id = `${product.id}|${size}`;
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      productId: product.id,
      name: product.name,
      details: size,
      price: Number(price),
      quantity: 1
    });
  }

  updateCart();
}

// إجمالي السلة
function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// عدد المنتجات
function getCartCount() {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

// تحديث السلة
function updateCart() {
  const count = getCartCount();
  const total = getCartTotal();

  const cartCount = document.getElementById("cartCount");
  const totalElement = document.getElementById("cartTotal");

  if (cartCount) cartCount.textContent = count;
  if (totalElement) totalElement.textContent = formatPrice(total);

  renderCartItems();
  renderSuggestions();
}

// عرض محتويات السلة
function renderCartItems() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML =
      '<p class="empty-cart">لسه ما ضفتش أي منتجات للسلة.</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">

      <div>
        <div class="cart-item-name">
          ${escapeHTML(item.name)}
          ${item.details ? `(${escapeHTML(item.details)})` : ""}
        </div>

        <div class="cart-item-price">
          ${formatPrice(item.price)} × ${item.quantity}
          = ${formatPrice(item.price * item.quantity)}
        </div>
      </div>

      <div class="cart-item-actions">

        <button
          class="quantity-btn"
          data-change-id="${escapeHTML(item.id)}"
          data-amount="1"
          aria-label="زيادة الكمية"
        >+</button>

        <strong>${item.quantity}</strong>

        <button
          class="quantity-btn"
          data-change-id="${escapeHTML(item.id)}"
          data-amount="-1"
          aria-label="تقليل الكمية"
        >−</button>

        <button
          class="remove-btn"
          data-remove-id="${escapeHTML(item.id)}"
          aria-label="حذف المنتج"
        >×</button>

      </div>
    </div>
  `).join("");
}

// تغيير الكمية
function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

// حذف منتج
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// إنشاء اقتراحات تلقائيًا من الأقسام النشطة
function getSuggestionCategories() {
  return categories
    .filter(category => category.slug !== "pizza")
    .map(category => ({
      key: category.slug,
      title: category.name,
      prompt: `شوف باقي ${category.name}`,
      onlySoda: category.slug === "drinks"
    }));
}

// التحقق من وجود المنتج بالسلة
function isInCart(productId) {
  return cart.some(item =>
    String(item.productId) === String(productId) &&
    item.details === ""
  );
}

// عرض اقتراحات قسم
function renderSuggestionCategory(category) {
  let available = products.filter(product =>
    product.category === category.key &&
    product.available &&
    !isInCart(product.id) &&
    getProductPrice(product) != null
  );

  if (category.onlySoda) {
    available = available.filter(
      product => product.name === "مشروب غازي"
    );
  }

  if (available.length === 0) return "";

  const randomProduct =
    available[Math.floor(Math.random() * available.length)];

  const options = products
    .filter(product => {
      if (product.category !== category.key) return false;
      if (category.onlySoda && product.name !== "مشروب غازي") return false;
      if (getProductPrice(product) == null) return false;
      return true;
    })
    .map(product => {
      const alreadyAdded = isInCart(product.id);

      return `
        <div class="suggestion-option">

          <span>${escapeHTML(product.name)}</span>

          <strong>${formatPrice(getProductPrice(product))}</strong>

          <button
            ${alreadyAdded || !product.available ? "disabled" : ""}
            data-suggestion-id="${escapeHTML(product.id)}"
          >
            ${!product.available ? "خلصان" : alreadyAdded ? "مضاف ✓" : "+ أضف"}
          </button>

        </div>
      `;
    }).join("");

  const optionsId = `options-${safeSlug(category.key)}`;

  return `
    <div class="suggestion-group">

      <div class="suggestion-group-title">
        ${escapeHTML(category.title)}
      </div>

      <div class="suggestion-product">

        <div class="suggestion-product-info">
          <strong>${escapeHTML(randomProduct.name)}</strong>
          <span>${formatPrice(getProductPrice(randomProduct))}</span>
        </div>

        <button
          class="suggestion-add-btn"
          data-suggestion-id="${escapeHTML(randomProduct.id)}"
        >
          + أضف
        </button>

      </div>

      <button
        class="suggestion-toggle"
        data-toggle-category="${escapeHTML(category.key)}"
      >
        ${escapeHTML(category.prompt)}
      </button>

      <div class="suggestion-options" id="${optionsId}">
        ${options}
      </div>

    </div>
  `;
}

// تحديث الاقتراحات
function renderSuggestions() {
  const container = document.getElementById("suggestionsList");
  const section = document.getElementById("suggestionsSection");

  if (!container || !section) return;

  if (cart.length === 0) {
    section.style.display = "none";
    container.innerHTML = "";
    return;
  }

  section.style.display = "block";

  container.innerHTML = getSuggestionCategories()
    .map(renderSuggestionCategory)
    .join("");
}

// فتح وإغلاق الاقتراحات
function toggleSuggestion(category) {
  const options = document.getElementById(
    `options-${safeSlug(category)}`
  );

  if (options) options.classList.toggle("open");
}

// فتح السلة
function openCart() {
  document.getElementById("cartModal")?.classList.add("show");
  document.body.style.overflow = "hidden";
}

// إغلاق السلة
function closeCart() {
  document.getElementById("cartModal")?.classList.remove("show");
  document.body.style.overflow = "";
}

// إعداد أزرار السلة
function setupCartButtons() {
  document.getElementById("openCart")
    ?.addEventListener("click", openCart);

  document.getElementById("closeCart")
    ?.addEventListener("click", closeCart);

  document.getElementById("cartModal")
    ?.addEventListener("click", event => {
      if (event.target.id === "cartModal") {
        closeCart();
      }
    });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
    }
  });
}

// التعامل مع أزرار المنتجات والسلة
function setupProductActions() {
  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-product]");

    if (addButton) {
      addToCart(
        addButton.dataset.addProduct,
        addButton.dataset.size || ""
      );
      return;
    }

    const suggestionButton = event.target.closest("[data-suggestion-id]");

    if (suggestionButton) {
      if (suggestionButton.disabled) return;

      addToCart(suggestionButton.dataset.suggestionId);
      return;
    }

    const changeButton = event.target.closest("[data-change-id]");

    if (changeButton) {
      changeQuantity(
        changeButton.dataset.changeId,
        Number(changeButton.dataset.amount)
      );
      return;
    }

    const removeButton = event.target.closest("[data-remove-id]");

    if (removeButton) {
      removeFromCart(removeButton.dataset.removeId);
      return;
    }

    const toggleButton = event.target.closest("[data-toggle-category]");

    if (toggleButton) {
      toggleSuggestion(toggleButton.dataset.toggleCategory);
    }
  });
}

// إعداد إتمام الطلب
function setupCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("ضيف منتجات للسلة الأول.");
      return;
    }

    // التأكد من أن المنتجات لم تصبح غير متاحة
    for (const item of cart) {
      const currentProduct = products.find(
        product => String(product.id) === String(item.productId)
      );

      if (currentProduct && !currentProduct.available) {
        alert(
          `المنتج ${currentProduct.name} خلصان حاليًا. احذفه من السلة لإكمال الطلب.`
        );
        return;
      }
    }

    const name = document.getElementById("customerName").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const notes = document.getElementById("customerNotes").value.trim();

    if (!name || !address || !phone) {
      alert("من فضلك اكتب الاسم والعنوان ورقم الموبايل.");
      return;
    }

    let message = "🍕 *طلب جديد من SO PIZZA* 🍕\n\n";

    message += `👤 الاسم: ${name}\n`;
    message += `📍 العنوان: ${address}\n`;
    message += `📞 رقم الموبايل: ${phone}\n\n`;

    message += "🛒 *تفاصيل الطلب:*\n";

    cart.forEach((item, index) => {
      message += `${index + 1}- ${item.name}`;

      if (item.details) {
        message += ` (${item.details})`;
      }

      message += `\n   الكمية: ${item.quantity}`;
      message += `\n   سعر القطعة: ${item.price} جنيه`;
      message += `\n   الإجمالي: ${item.price * item.quantity} جنيه\n\n`;
    });

    message += `💰 *إجمالي المنتجات: ${getCartTotal()} جنيه*\n`;
    message += "🚚 رسوم التوصيل تُحدد حسب العنوان.\n";
    message += "📌 إجمالي المنتجات لا يشمل رسوم التوصيل.\n";

    if (notes) {
      message += `\n📝 ملاحظات: ${notes}\n`;
    }

    message += "\nشكراً لاختياركم SO PIZZA ❤️";

    const selectedNumber =
      whatsappNumbers[
        Math.floor(Math.random() * whatsappNumbers.length)
      ];

    const whatsappURL =
      `https://wa.me/${selectedNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  });
}

// تحديث المنتجات لحظيًا
function setupProductsRealtime() {
  return supabaseClient
    .channel("products-live-updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "products"
      },
      () => loadProducts()
    )
    .subscribe();
}

// تحديث الأقسام لحظيًا
function setupCategoriesRealtime() {
  return supabaseClient
    .channel("categories-live-updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "categories"
      },
      async () => {
        await loadCategories();
        renderAllProducts();
      }
    )
    .subscribe();
}

// تحديث العروض لحظيًا
function setupPromotionsRealtime() {
  return supabaseClient
    .channel("promotions-live-updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "promotions"
      },
      () => loadPromotions()
    )
    .subscribe();
}

// تشغيل المنيو
async function initializeMenu() {
  if (typeof supabaseClient === "undefined") {
    console.error("Supabase client is not initialized.");
    alert("تعذر الاتصال بإعدادات قاعدة البيانات.");
    return;
  }

  setupCartButtons();
  setupProductActions();
  setupCheckout();

  await loadCategories();

  await Promise.all([
    loadProducts(true),
    loadPromotions()
  ]);

  setupProductsRealtime();
  setupCategoriesRealtime();
  setupPromotionsRealtime();
}

document.addEventListener("DOMContentLoaded", initializeMenu);