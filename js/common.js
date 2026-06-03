// 全局通用函数，处理登录状态、购物车、订单等核心数据

// 存储键名常量
const STORAGE_KEYS = {
    USERS: 'ecom_users',
    CURRENT_USER: 'ecom_current_user',
    CART_PREFIX: 'ecom_cart_',
    ORDERS_PREFIX: 'ecom_orders_'
};

// 初始化默认用户
function initDefaultUsers() {
    const users = getUsers();
    if (users.length === 0) {
        const defaultUser = {
            id: '1',
            username: 'testuser',
            password: '123456',
            email: 'test@example.com',
            fullname: '测试用户',
            phone: '13800000000',
            avatar: 'images/default-avatar.png'
        };
        users.push(defaultUser);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
}

// 获取所有用户
function getUsers() {
    const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
    return usersJson ? JSON.parse(usersJson) : [];
}

// 保存用户列表
function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// 注册新用户
function registerUser(userData) {
    const users = getUsers();
    const existing = users.find(u => u.username === userData.username);
    if (existing) {
        return { success: false, message: '用户名已存在' };
    }
    const newUser = {
        id: Date.now().toString(),
        ...userData,
        avatar: userData.avatar || 'images/default-avatar.png'
    };
    users.push(newUser);
    saveUsers(users);
    return { success: true, user: newUser };
}

// 登录验证
function loginUser(username, password) {
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        // 保存当前登录用户（不保存密码）
        const { password, ...safeUser } = user;
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));
        return { success: true, user: safeUser };
    }
    return { success: false, message: '用户名或密码错误' };
}

// 获取当前登录用户
function getCurrentUser() {
    const userJson = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userJson ? JSON.parse(userJson) : null;
}

// 退出登录
function logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    window.location.href = 'login.html';
}

// 检查登录状态，未登录则跳转
function checkAuthAndRedirect() {
    const user = getCurrentUser();
    if (!user && !window.location.pathname.includes('login.html')) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// 获取当前用户的购物车
function getCart() {
    const user = getCurrentUser();
    if (!user) return [];
    const cartKey = STORAGE_KEYS.CART_PREFIX + user.id;
    const cartJson = localStorage.getItem(cartKey);
    return cartJson ? JSON.parse(cartJson) : [];
}

// 保存购物车
function saveCart(cart) {
    const user = getCurrentUser();
    if (!user) return;
    const cartKey = STORAGE_KEYS.CART_PREFIX + user.id;
    localStorage.setItem(cartKey, JSON.stringify(cart));
}

// 添加商品到购物车
function addToCart(product, quantity = 1) {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({ product: product, quantity: quantity });
    }
    saveCart(cart);
    return true;
}

// 更新购物车商品数量
function updateCartItem(productId, quantity) {
    let cart = getCart();
    if (quantity <= 0) {
        cart = cart.filter(item => item.product.id !== productId);
    } else {
        const item = cart.find(item => item.product.id === productId);
        if (item) item.quantity = quantity;
    }
    saveCart(cart);
}

// 删除购物车商品
function removeCartItem(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.product.id !== productId);
    saveCart(cart);
}

// 清空购物车
function clearCart() {
    saveCart([]);
}

// 获取当前用户的订单列表
function getOrders() {
    const user = getCurrentUser();
    if (!user) return [];
    const ordersKey = STORAGE_KEYS.ORDERS_PREFIX + user.id;
    const ordersJson = localStorage.getItem(ordersKey);
    return ordersJson ? JSON.parse(ordersJson) : [];
}

// 保存订单列表
function saveOrders(orders) {
    const user = getCurrentUser();
    if (!user) return;
    const ordersKey = STORAGE_KEYS.ORDERS_PREFIX + user.id;
    localStorage.setItem(ordersKey, JSON.stringify(orders));
}

// 创建新订单
function createOrder(orderData) {
    const orders = getOrders();
    const newOrder = {
        id: 'ORD' + Date.now(),
        date: new Date().toLocaleString(),
        ...orderData,
        status: '已提交'
    };
    orders.unshift(newOrder);
    saveOrders(orders);
    // 清空购物车
    clearCart();
    return newOrder;
}

// 更新导航栏用户信息显示
function updateUserNav() {
    const user = getCurrentUser();
    const greetingSpan = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');
    if (greetingSpan && logoutBtn) {
        if (user) {
            greetingSpan.textContent = `欢迎，${user.fullname || user.username}`;
            logoutBtn.style.display = 'inline-block';
        } else {
            greetingSpan.textContent = '';
            logoutBtn.style.display = 'none';
        }
    }
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    initDefaultUsers();
    updateUserNav();
    // 除了login页面，其他页面检查登录
    if (!window.location.pathname.includes('login.html')) {
        checkAuthAndRedirect();
    }
});
