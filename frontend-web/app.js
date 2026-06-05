const products = [
  {
    id: 1,
    title: "MacBook Air M1 8GB 256GB",
    category: "数码",
    price: 390,
    condition: "Good",
    location: "Whiteknights",
    seller: "Lina",
    postedAt: "2026-06-05",
    image: "./assets/laptop.svg",
    acceptsBarter: true,
    status: "ACTIVE",
    description: "日常写作和网课使用，电池健康良好，随附英标充电器。可在图书馆门口当面验机。",
    tags: ["可交换", "当面验货"]
  },
  {
    id: 2,
    title: "通勤自行车带车锁",
    category: "交通",
    price: 65,
    condition: "Used",
    location: "Town Centre",
    seller: "Kevin",
    postedAt: "2026-06-04",
    image: "./assets/bike.svg",
    acceptsBarter: false,
    status: "ACTIVE",
    description: "适合校园到市中心通勤，刹车刚调整过。车身有正常使用痕迹，附车锁。",
    tags: ["线下自提"]
  },
  {
    id: 3,
    title: "Dell 24 寸显示器",
    category: "数码",
    price: 45,
    condition: "Good",
    location: "Cemetery Junction",
    seller: "Ming",
    postedAt: "2026-06-03",
    image: "./assets/monitor.svg",
    acceptsBarter: true,
    status: "ACTIVE",
    description: "HDMI 接口正常，适合论文写作和外接笔记本。可换小家电或教材。",
    tags: ["可交换", "数码"]
  },
  {
    id: 4,
    title: "商学院教材组合",
    category: "教材",
    price: 22,
    condition: "Good",
    location: "London Road",
    seller: "Yuki",
    postedAt: "2026-06-02",
    image: "./assets/textbooks.svg",
    acceptsBarter: true,
    status: "ACTIVE",
    description: "包含 marketing、accounting 和 management 三本，部分页有荧光笔标记。",
    tags: ["可交换", "教材"]
  },
  {
    id: 5,
    title: "电热水壶 1.7L",
    category: "家电",
    price: 9,
    condition: "Used",
    location: "Whiteknights",
    seller: "Chen",
    postedAt: "2026-06-01",
    image: "./assets/kettle.svg",
    acceptsBarter: false,
    status: "ACTIVE",
    description: "搬家出清，功能正常，适合宿舍或 shared house 使用。",
    tags: ["£30 以下"]
  },
  {
    id: 6,
    title: "学习椅，可调高度",
    category: "家具",
    price: 28,
    condition: "Like new",
    location: "Earley",
    seller: "Anna",
    postedAt: "2026-05-31",
    image: "./assets/chair.svg",
    acceptsBarter: false,
    status: "RESERVED",
    description: "去年九月购入，使用时间短。当前已预留，可继续咨询排队。",
    tags: ["已预留"]
  }
];

const categories = ["全部", "数码", "交通", "教材", "家电", "家具"];
const state = {
  category: "全部",
  query: "",
  barterOnly: false,
  availableOnly: true,
  condition: "all",
  sort: "latest",
  quick: "all",
  favoritesOnly: false,
  favorites: new Set([3]),
  activities: []
};

const grid = document.querySelector("#productGrid");
const categoryList = document.querySelector("#categoryList");
const resultMeta = document.querySelector("#resultMeta");
const searchInput = document.querySelector("#searchInput");
const barterOnly = document.querySelector("#barterOnly");
const availableOnly = document.querySelector("#availableOnly");
const conditionFilter = document.querySelector("#conditionFilter");
const sortSelect = document.querySelector("#sortSelect");
const emptyState = document.querySelector("#emptyState");
const drawer = document.querySelector("#detailDrawer");
const drawerBackdrop = document.querySelector("#drawerBackdrop");
const detailContent = document.querySelector("#detailContent");
const publishModal = document.querySelector("#publishModal");
const publishForm = document.querySelector("#publishForm");
const activityList = document.querySelector("#activityList");
const messageCount = document.querySelector("#messageCount");
const toast = document.querySelector("#toast");

function formatPrice(price) {
  return `£${Number(price).toLocaleString("en-GB")}`;
}

function conditionLabel(condition) {
  return {
    "Like new": "接近全新",
    Good: "良好",
    Used: "正常使用"
  }[condition] || condition;
}

function renderCategories() {
  categoryList.innerHTML = categories.map((category) => {
    const count = category === "全部" ? products.length : products.filter((item) => item.category === category).length;
    const active = state.category === category ? " is-active" : "";
    return `<button class="category-button${active}" type="button" data-category="${category}">
      <span>${category}</span>
      <small>${count}</small>
    </button>`;
  }).join("");
}

function getFilteredProducts() {
  const query = state.query.trim().toLowerCase();
  let list = products.filter((item) => {
    const matchesCategory = state.category === "全部" || item.category === state.category;
    const matchesQuery = !query || `${item.title} ${item.description} ${item.location}`.toLowerCase().includes(query);
    const matchesBarter = !state.barterOnly || item.acceptsBarter;
    const matchesAvailable = !state.availableOnly || item.status === "ACTIVE";
    const matchesCondition = state.condition === "all" || item.condition === state.condition;
    const matchesFavorites = !state.favoritesOnly || state.favorites.has(item.id);
    return matchesCategory && matchesQuery && matchesBarter && matchesAvailable && matchesCondition && matchesFavorites;
  });

  if (state.quick === "near") {
    list = list.filter((item) => item.location === "Whiteknights");
  }
  if (state.quick === "barter") {
    list = list.filter((item) => item.acceptsBarter);
  }
  if (state.quick === "under30") {
    list = list.filter((item) => item.price < 30);
  }

  return list.sort((a, b) => {
    if (state.sort === "priceAsc") return a.price - b.price;
    if (state.sort === "priceDesc") return b.price - a.price;
    return new Date(b.postedAt) - new Date(a.postedAt);
  });
}

function renderProducts() {
  const list = getFilteredProducts();
  resultMeta.textContent = `${list.length} 件商品 · ${state.availableOnly ? "可交易优先" : "包含已预留"}`;
  emptyState.hidden = list.length > 0;
  grid.innerHTML = list.map((item) => {
    const favorite = state.favorites.has(item.id) ? "已收藏" : "收藏";
    const badge = item.acceptsBarter ? "可交换" : item.status === "RESERVED" ? "已预留" : "可购买";
    return `<article class="product-card">
      <button type="button" data-open="${item.id}" aria-label="查看 ${item.title}">
        <div class="product-image">
          <img src="${item.image}" alt="${item.title}">
          <span class="badge">${badge}</span>
        </div>
        <div class="product-body">
          <div class="product-title">${item.title}</div>
          <div class="product-meta">
            <span class="price">${formatPrice(item.price)}</span>
            <span class="place">${item.location}</span>
          </div>
          <div class="product-foot">
            <span class="tag">${conditionLabel(item.condition)}</span>
            <span class="tag">${item.category}</span>
            <span class="tag">${favorite}</span>
          </div>
        </div>
      </button>
    </article>`;
  }).join("");
}

function openDetail(id) {
  const item = products.find((product) => product.id === id);
  if (!item) return;

  const favoriteLabel = state.favorites.has(item.id) ? "取消收藏" : "收藏";
  detailContent.innerHTML = `<img class="detail-cover" src="${item.image}" alt="${item.title}">
    <div class="detail-content">
      <h2>${item.title}</h2>
      <div class="detail-price">${formatPrice(item.price)}</div>
      <div class="detail-meta">
        <div class="meta-box"><span>成色</span><strong>${conditionLabel(item.condition)}</strong></div>
        <div class="meta-box"><span>位置</span><strong>${item.location}</strong></div>
        <div class="meta-box"><span>卖家</span><strong>${item.seller}</strong></div>
        <div class="meta-box"><span>状态</span><strong>${item.status === "ACTIVE" ? "可交易" : "已预留"}</strong></div>
      </div>
      <p>${item.description}</p>
      <div class="detail-actions">
        <button class="primary-button" type="button" data-contact="${item.id}">
          <span class="icon chat" aria-hidden="true"></span>
          咨询
        </button>
        <button class="ghost-button" type="button" data-barter="${item.id}">
          <span class="icon swap" aria-hidden="true"></span>
          以物易物
        </button>
        <button class="ghost-button" type="button" data-favorite="${item.id}">
          <span class="icon heart" aria-hidden="true"></span>
          ${favoriteLabel}
        </button>
        <button class="ghost-button" type="button" data-report="${item.id}">举报</button>
      </div>
    </div>`;

  drawerBackdrop.hidden = false;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDetail() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.hidden = true;
}

function addActivity(title, detail) {
  state.activities.unshift({
    title,
    detail,
    at: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
  });
  renderActivities();
}

function renderActivities() {
  messageCount.textContent = state.activities.length;
  activityList.innerHTML = state.activities.length
    ? state.activities.map((item) => `<div class="activity-item">
        <strong>${item.title}</strong>
        <span>${item.detail} · ${item.at}</span>
      </div>`).join("")
    : `<div class="activity-item"><strong>暂无咨询</strong><span>从商品详情发起咨询后会显示在这里。</span></div>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function setQuickFilter(value) {
  state.quick = value;
  document.querySelectorAll("[data-quick]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.quick === value);
  });
  renderProducts();
}

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCategories();
  renderProducts();
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open]");
  if (!button) return;
  openDetail(Number(button.dataset.open));
});

detailContent.addEventListener("click", (event) => {
  const contact = event.target.closest("[data-contact]");
  const barter = event.target.closest("[data-barter]");
  const favorite = event.target.closest("[data-favorite]");
  const report = event.target.closest("[data-report]");
  const id = Number((contact || barter || favorite || report)?.dataset.contact || (barter || favorite || report)?.dataset.barter || (favorite || report)?.dataset.favorite || report?.dataset.report);
  const item = products.find((product) => product.id === id);
  if (!item) return;

  if (contact) {
    addActivity(item.title, `已向 ${item.seller} 发起咨询`);
    showToast("咨询已加入右侧列表");
  }
  if (barter) {
    if (!item.acceptsBarter) {
      showToast("卖家暂未开启以物易物");
      return;
    }
    addActivity(item.title, "已生成以物易物意向");
    showToast("以物易物意向已记录");
  }
  if (favorite) {
    if (state.favorites.has(item.id)) {
      state.favorites.delete(item.id);
      showToast("已取消收藏");
    } else {
      state.favorites.add(item.id);
      showToast("已收藏");
    }
    openDetail(item.id);
    renderProducts();
  }
  if (report) {
    addActivity(item.title, "举报已提交待审核");
    showToast("举报已提交");
  }
});

document.querySelector("#closeDrawer").addEventListener("click", closeDetail);
drawerBackdrop.addEventListener("click", closeDetail);

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderProducts();
});

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProducts();
});

barterOnly.addEventListener("change", (event) => {
  state.barterOnly = event.target.checked;
  renderProducts();
});

availableOnly.addEventListener("change", (event) => {
  state.availableOnly = event.target.checked;
  renderProducts();
});

conditionFilter.addEventListener("change", (event) => {
  state.condition = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

document.querySelector("#favoritesToggle").addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  document.querySelector("#favoritesToggle").classList.toggle("is-active", state.favoritesOnly);
  renderProducts();
  showToast(state.favoritesOnly ? "只看收藏" : "已显示全部");
});

document.querySelectorAll("[data-quick]").forEach((button) => {
  button.addEventListener("click", () => setQuickFilter(button.dataset.quick));
});

document.querySelector("#openPublish").addEventListener("click", () => {
  publishModal.hidden = false;
});

document.querySelector("#closePublish").addEventListener("click", () => {
  publishModal.hidden = true;
});

publishModal.addEventListener("click", (event) => {
  if (event.target === publishModal) {
    publishModal.hidden = true;
  }
});

publishForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(publishForm);
  products.unshift({
    id: Math.max(...products.map((item) => item.id)) + 1,
    title: data.get("title").toString(),
    category: data.get("category").toString(),
    price: Number(data.get("price")),
    condition: "Good",
    location: data.get("location").toString(),
    seller: "Me",
    postedAt: new Date().toISOString().slice(0, 10),
    image: "./assets/chair.svg",
    acceptsBarter: data.get("barter") === "on",
    status: "PENDING_REVIEW",
    description: data.get("description").toString(),
    tags: ["待审核"]
  });
  publishForm.reset();
  publishModal.hidden = true;
  renderCategories();
  renderProducts();
  showToast("商品已提交审核");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDetail();
    publishModal.hidden = true;
  }
});

renderCategories();
renderProducts();
renderActivities();
