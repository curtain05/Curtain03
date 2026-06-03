// 商品数据加载模块
let productsData = [];

// 从json文件加载商品数据
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        if (!response.ok) {
            throw new Error('加载商品数据失败');
        }
        const data = await response.json();
        productsData = data;
        return productsData;
    } catch (error) {
        console.error('Error loading products:', error);
        // 返回备用数据
        return getFallbackProducts();
    }
}

function getFallbackProducts() {
    return [
        { id: 1, name: "示例商品1", category: "electronics", price: 1999, image: "images/product1.jpg", description: "这是一个示例商品" },
        { id: 2, name: "示例商品2", category: "clothing", price: 299, image: "images/product2.jpg", description: "另一个示例商品" }
    ];
}

function getProductById(id) {
    return productsData.find(p => p.id == id);
}
