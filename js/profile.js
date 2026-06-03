// 个人中心页面逻辑
function renderProfile() {
    const user = getCurrentUser();
    if (!user) return;
    
    document.getElementById('profileUsername').textContent = user.username;
    document.getElementById('profileFullname').textContent = user.fullname || '未设置';
    document.getElementById('profileEmail').textContent = user.email || '未设置';
    document.getElementById('profilePhone').textContent = user.phone || '未设置';
    const avatar = document.getElementById('profileAvatar');
    if (avatar) avatar.src = user.avatar || 'images/default-avatar.png';
}

function renderOrders() {
    const orders = getOrders();
    const ordersContainer = document.getElementById('ordersList');
    
    if (!ordersContainer) return;
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = '<div class="empty-orders">暂无订单，去首页逛逛吧~</div>';
        return;
    }
    
    ordersContainer.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <span class="order-id">订单号: ${order.id}</span>
                <span class="order-date">${order.date}</span>
                <span class="order-total">¥${order.totalAmount.toFixed(2)}</span>
            </div>
            <div class="order-products">${order.products}</div>
            <div class="order-address">收货人: ${order.receiver} | 电话: ${order.phone} | 地址: ${order.address}</div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderProfile();
    renderOrders();
});
