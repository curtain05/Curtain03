// 购物车页面逻辑
function renderCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;
    
    const cart = getCart();
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart">🛒 购物车空空如也，快去逛逛吧~</div>';
        const summary = document.querySelector('.cart-summary');
        if (summary) summary.style.display = 'none';
        return;
    }
    
    const summaryDiv = document.querySelector('.cart-summary');
    if (summaryDiv) summaryDiv.style.display = 'block';
    
    let totalPrice = 0;
    
    const tableHtml = `
        <table class="cart-table">
            <thead>
                <tr><th>商品信息</th><th>单价</th><th>数量</th><th>小计</th><th>操作</th></tr>
            </thead>
            <tbody>
                ${cart.map(item => {
                    const itemTotal = item.product.price * item.quantity;
                    totalPrice += itemTotal;
                    return `
                        <tr data-product-id="${item.product.id}">
                            <td class="cart-product-info">
                                <img src="${item.product.image}" class="cart-product-image" onerror="this.src='images/default-avatar.png'">
                                <span class="cart-product-name">${item.product.name}</span>
                            </td>
                            <td>¥${item.product.price}</td>
                            <td>
                                <div class="quantity-control">
                                    <button class="quantity-btn minus">-</button>
                                    <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                    <button class="quantity-btn plus">+</button>
                                </div>
                            </td>
                            <td class="item-total">¥${itemTotal.toFixed(2)}</td>
                            <td><button class="remove-btn">🗑️</button></td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
        <div class="cart-summary">
            <h3>总计：<span id="cartTotalPrice">¥${totalPrice.toFixed(2)}</span></h3>
            <a href="checkout.html" class="checkout-link">去结算</a>
        </div>
    `;
    
    cartContainer.innerHTML = tableHtml;
    
    // 绑定事件
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = btn.closest('tr');
            const productId = parseInt(row.dataset.productId);
            removeCartItem(productId);
            renderCart();
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = btn.closest('tr');
            const productId = parseInt(row.dataset.productId);
            const cart = getCart();
            const item = cart.find(i => i.product.id === productId);
            if (item) {
                updateCartItem(productId, item.quantity + 1);
                renderCart();
            }
        });
    });
    
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = btn.closest('tr');
            const productId = parseInt(row.dataset.productId);
            const cart = getCart();
            const item = cart.find(i => i.product.id === productId);
            if (item && item.quantity > 1) {
                updateCartItem(productId, item.quantity - 1);
                renderCart();
            } else if (item && item.quantity === 1) {
                if (confirm('确定要删除此商品吗？')) {
                    removeCartItem(productId);
                    renderCart();
                }
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
