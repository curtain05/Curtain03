// 商品硬编码数据（直接写在 JS 里，不依赖 products.json）
const productsData = [
    { id: 1, name: "Apple iPhone 15 Pro Max", category: "electronics", price: 9999, image: "images/product1.jpg", description: "旗舰手机" },
    { id: 2, name: "Sony WH-1000XM5 降噪耳机", category: "electronics", price: 1999, image: "images/product2.jpg", description: "顶级降噪" },
    { id: 3, name: "Nike Air Jordan 1 Mid", category: "clothing", price: 1299, image: "images/product3.jpg", description: "经典篮球鞋" },
    { id: 4, name: "北欧风格简约台灯", category: "home", price: 299, image: "images/product4.jpg", description: "温馨灯光" },
    { id: 5, name: "小米智能运动手环8", category: "electronics", price: 249, image: "images/product5.jpg", description: "健康监测" },
    { id: 6, name: "男士休闲纯棉T恤", category: "clothing", price: 99, image: "images/product6.jpg", description: "夏季百搭" },
    { id: 7, name: "陶瓷简约餐具套装", category: "home", price: 159, image: "images/product7.jpg", description: "北欧风格" },
    { id: 8, name: "ASUS 游戏笔记本电脑", category: "electronics", price: 7299, image: "images/product8.jpg", description: "高性能游戏本" }
];

let currentProducts = [...productsData];
let currentCategory = 'all';
let searchKeyword = '';

// 轮播图初始化（保持不变）
let currentSlide = 0;
let slideInterval;

function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide img');
    const dotsContainer = document.querySelector('.carousel-dots');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    if (!slides.length) return;
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    function goToSlide(index) {
        currentSlide = index;
        const slideWidth = slides[0].clientWidth;
        document.querySelector('.carousel-slide').style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        updateDots();
        resetInterval();
    }
    function updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentSlide));
    }
    function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; goToSlide(currentSlide); }
    function prevSlide() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; goToSlide(currentSlide); }
    function resetInterval() { if (slideInterval) clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 4000); }
    prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
    nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
    window.addEventListener('resize', () => goToSlide(currentSlide));
    resetInterval();
    goToSlide(0);
}

function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    if (products.length === 0) {
        grid.innerHTML = '<div class="text-center" style="grid-column:1/-1; padding: 50px;">没有找到相关商品</div>';
        return;
    }
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='images/default-avatar.png'">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price}</div>
                <button class="add-to-cart-btn" data-id="${product.id}">加入购物车</button>
            </div>
        </div>
    `).join('');
    document.querySelectorAll('.product-card').forEach(card => {
        const productId = card.dataset.id;
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) return;
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.id);
            const product = productsData.find(p => p.id === productId);
            if (product && typeof addToCart === 'function') {
                addToCart(product, 1);
                alert('已添加到购物车');
            } else {
                alert('请先登录');
            }
        });
    });
}

function filterProducts() {
    let filtered = [...productsData];
    if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
    if (searchKeyword.trim() !== '') {
        const kw = searchKeyword.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(kw));
    }
    currentProducts = filtered;
    renderProducts(currentProducts);
}

function setupCategoryFilter() {
    const btns = document.querySelectorAll('.category-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            filterProducts();
        });
    });
}

function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchKeyword = searchInput.value;
            filterProducts();
        });
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchKeyword = searchInput.value;
                filterProducts();
            }
        });
    }
}

// 页面启动
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderProducts(productsData);
    setupCategoryFilter();
    setupSearch();
});