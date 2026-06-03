// 结算页面逻辑
function renderCheckoutItems() {
    const cart = getCart();
    const itemsContainer = document.getElementById('checkoutItems');
    const totalSpan = document.getElementById('checkoutTotal');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<div class="empty-cart">购物车为空，无法结算</div>';
        return false;
    }
    
    let total = 0;
    itemsContainer.innerHTML = cart.map(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;
        return `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <div class="checkout-item-name">${item.product.name}</div>
                    <div class="checkout-item-price">¥${item.product.price} × ${item.quantity}</div>
                </div>
                <div class="checkout-item-total">¥${itemTotal.toFixed(2)}</div>
            </div>
        `;
    }).join('');
    
    totalSpan.textContent = `¥${total.toFixed(2)}`;
    return true;
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    productsData = window.productsData || [];
    renderCheckoutItems();
    
    const submitBtn = document.getElementById('submitOrderBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const receiver = document.getElementById('receiver').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const address = document.getElementById('address').value.trim();
            
            if (!receiver || !phone || !address) {
                alert('请完整填写收货信息');
                return;
            }
            
            const cart = getCart();
            if (cart.length === 0) {
                alert('购物车已空，无法提交订单');
                window.location.href = 'cart.html';
                return;
            }
            
            let totalAmount = 0;
            const productsSummary = cart.map(item => {
                totalAmount += item.product.price * item.quantity;
                return `${item.product.name} x${item.quantity}`;
            }).join(', ');
            
            const orderData = {
                receiver,
                phone,
                address,
                totalAmount,
                products: productsSummary,
                items: JSON.parse(JSON.stringify(cart)) // 保存快照
            };
            
            createOrder(orderData);
            alert('订单提交成功！');
            window.location.href = 'profile.html';
        });
    }
});
