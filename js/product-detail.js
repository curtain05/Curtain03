// 商品详情页逻辑
document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    productsData = window.productsData || [];
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = productsData.find(p => p.id === productId);
    
    if (!product) {
        document.querySelector('.product-detail-container').innerHTML = '<div class="alert alert-error">商品不存在</div>';
        return;
    }
    
    // 渲染详情
    document.getElementById('detailImage').src = product.image;
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').innerHTML = `¥${product.price}`;
    document.getElementById('detailDescription').textContent = product.description;
    
    // 加入购物车
    const addBtn = document.getElementById('addToCartBtn');
    const quantityInput = document.getElementById('quantity');
    
    addBtn.addEventListener('click', () => {
        let quantity = parseInt(quantityInput.value);
        if (isNaN(quantity) || quantity < 1) quantity = 1;
        addToCart(product, quantity);
        alert(`成功添加 ${quantity} 件商品到购物车`);
    });
    
    // 设置图片加载错误时的备用图片
    const img = document.getElementById('detailImage');
    img.onerror = () => { img.src = 'images/default-avatar.png'; };
});
