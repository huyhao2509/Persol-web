const products = [
    {
        id: 1,
        title: 'Tròng kính phân cực Chemi PolarCoat',
        price: 6930000,
        image: './asset/img/trong-kinh-chemi-polar-coat-1.jpg',
        category: 'premium',
        description: 'Tròng kính phân cực cao cấp, giảm chói và bảo vệ mắt.',
        rating: 4.5,
        reviews: 125,
        inStock: true
    },
    {
        id: 2,
        title: 'Tròng kính phi cầu 2 mặt Chemi Double Aspheric',
        price: 1120000,
        image: './asset/img/chemi-double-aspheric-2.jpg',
        category: 'standard',
        description: 'Thiết kế phi cầu 2 mặt, nhẹ và dễ đeo.',
        rating: 4.2,
        reviews: 98,
        inStock: true
    },
    {
        id: 3,
        title: 'Tròng kính chống ánh sáng xanh Chemi',
        price: 720000,
        image: './asset/img/chemi-u10-trong-kinh-kiem-soat-can-thi-2.jpg',
        category: 'standard',
        description: 'Bảo vệ mắt khi dùng màn hình nhiều giờ.',
        rating: 4.3,
        reviews: 204,
        inStock: true
    },
    {
        id: 4,
        title: 'Tròng kính đa tính năng cao cấp',
        price: 12720000,
        image: './asset/img/003-1.jpg',
        category: 'ultra-premium',
        description: 'Tích hợp chống UV, chống ánh sáng xanh và phân cực.',
        rating: 4.8,
        reviews: 340,
        inStock: true
    },
    {
        id: 5,
        title: 'Tròng kính tiêu chuẩn màu nâu',
        price: 520000,
        image: './asset/img/807.jpg',
        category: 'basic',
        description: 'Màu nâu cơ bản, dùng hằng ngày.',
        rating: 4.0,
        reviews: 156,
        inStock: true
    },
    {
        id: 6,
        title: 'Tròng kính BLX chuyên dụng',
        price: 1720000,
        image: './asset/img/BLX.jpg',
        category: 'premium',
        description: 'Cải thiện độ tương phản và tầm nhìn.',
        rating: 4.4,
        reviews: 187,
        inStock: true
    },
    {
        id: 7,
        title: 'Tròng kính C2 tinh tế',
        price: 5720000,
        image: './asset/img/C2-3.jpg',
        category: 'premium',
        description: 'Trong suốt cao, phong cách sang trọng.',
        rating: 4.6,
        reviews: 223,
        inStock: true
    },
    {
        id: 8,
        title: 'Tròng kính C1 cao cấp',
        price: 12720000,
        image: './asset/img/C1-2.jpg',
        category: 'ultra-premium',
        description: 'Dòng cao cấp dành cho khách hàng khó tính.',
        rating: 4.9,
        reviews: 410,
        inStock: true
    },
    {
        id: 9,
        title: 'Tròng kính JWW thời trang',
        price: 10720000,
        image: './asset/img/JWW.jpg',
        category: 'ultra-premium',
        description: 'Kết hợp thời trang và công nghệ.',
        rating: 4.7,
        reviews: 289,
        inStock: true
    },
    {
        id: 10,
        title: 'Tròng kính đơn tiêu chuẩn',
        price: 1820000,
        image: './asset/img/003-1.jpg',
        category: 'standard',
        description: 'Phù hợp nhu cầu cơ bản.',
        rating: 4.1,
        reviews: 132,
        inStock: true
    },
    {
        id: 11,
        title: 'Tròng kính phổ thông',
        price: 1000000,
        image: './asset/img/003-1.jpg',
        category: 'basic',
        description: 'Giá hợp lý, chất lượng ổn.',
        rating: 3.9,
        reviews: 87,
        inStock: true
    },
    {
        id: 12,
        title: 'Tròng kính nâu nhạt cao cấp',
        price: 2000000,
        image: './asset/img/807.jpg',
        category: 'standard',
        description: 'Tông màu nhẹ, dễ phối đồ.',
        rating: 4.3,
        reviews: 145,
        inStock: true
    }
];

function formatPrice(price) {
    return Number(price).toLocaleString('vi-VN') + '₫';
}

function getProductById(id) {
    const productId = parseInt(id, 10);
    return products.find((product) => product.id === productId);
}

function getCategoryLabel(category) {
    const categoryMap = {
        basic: 'Cơ bản',
        standard: 'Tiêu chuẩn',
        premium: 'Premium',
        'ultra-premium': 'Ultra Premium'
    };

    return categoryMap[category] || 'Khác';
}
