const products = [
    {
        id: 1,
        title: 'Trong kinh phan cuc Chemi PolarCoat',
        price: 6930000,
        image: './asset/img/chemi-double-aspheric-2.jpg',
        category: 'premium',
        description: 'Trong kinh phan cuc cao cap, giam choi va bao ve mat.',
        rating: 4.5,
        reviews: 125,
        inStock: true
    },
    {
        id: 2,
        title: 'Trong kinh phi cau 2 mat CHEMI Double Aspheric',
        price: 1120000,
        image: './asset/img/chemi-u10-trong-kinh-kiem-soat-can-thi-2.jpg',
        category: 'standard',
        description: 'Thiet ke phi cau 2 mat, nhe va de deo.',
        rating: 4.2,
        reviews: 98,
        inStock: true
    },
    {
        id: 3,
        title: 'Trong kinh chong anh sang xanh CHEMI',
        price: 720000,
        image: './asset/img/trong-kinh-chemi-polar-coat-1.jpg',
        category: 'standard',
        description: 'Bao ve mat khi dung man hinh nhieu gio.',
        rating: 4.3,
        reviews: 204,
        inStock: true
    },
    {
        id: 4,
        title: 'Trong kinh da tinh nang cao cap',
        price: 12720000,
        image: './asset/img/003-1.jpg',
        category: 'ultra-premium',
        description: 'Tich hop UV, blue light va phan cuc.',
        rating: 4.8,
        reviews: 340,
        inStock: true
    },
    {
        id: 5,
        title: 'Trong kinh tieu chuan mau nau',
        price: 520000,
        image: './asset/img/807.jpg',
        category: 'basic',
        description: 'Mau nau co ban, dung hang ngay.',
        rating: 4.0,
        reviews: 156,
        inStock: true
    },
    {
        id: 6,
        title: 'Trong kinh BLX chuyen dung',
        price: 1720000,
        image: './asset/img/BLX.jpg',
        category: 'premium',
        description: 'Cai thien do tuong phan va tam nhin.',
        rating: 4.4,
        reviews: 187,
        inStock: true
    },
    {
        id: 7,
        title: 'Trong kinh C2 tinh te',
        price: 5720000,
        image: './asset/img/C2-3.jpg',
        category: 'premium',
        description: 'Trong suot cao, phong cach sang trong.',
        rating: 4.6,
        reviews: 223,
        inStock: true
    },
    {
        id: 8,
        title: 'Trong kinh C1 cao cap',
        price: 12720000,
        image: './asset/img/C1-2.jpg',
        category: 'ultra-premium',
        description: 'Dong cao cap danh cho khach hang kho tinh.',
        rating: 4.9,
        reviews: 410,
        inStock: true
    },
    {
        id: 9,
        title: 'Trong kinh JWW thoi trang',
        price: 10720000,
        image: './asset/img/JWW.jpg',
        category: 'ultra-premium',
        description: 'Ket hop thoi trang va cong nghe.',
        rating: 4.7,
        reviews: 289,
        inStock: true
    },
    {
        id: 10,
        title: 'Trong kinh don tieu chuan',
        price: 1820000,
        image: './asset/img/003-1.jpg',
        category: 'standard',
        description: 'Phu hop nhu cau co ban.',
        rating: 4.1,
        reviews: 132,
        inStock: true
    },
    {
        id: 11,
        title: 'Trong kinh pho thong',
        price: 1000000,
        image: './asset/img/003-1.jpg',
        category: 'basic',
        description: 'Gia hop ly, chat luong on.',
        rating: 3.9,
        reviews: 87,
        inStock: true
    },
    {
        id: 12,
        title: 'Trong kinh nau nhat cao cap',
        price: 2000000,
        image: './asset/img/807.jpg',
        category: 'standard',
        description: 'Tong mau nhe, de phoi do.',
        rating: 4.3,
        reviews: 145,
        inStock: true
    }
];

function formatPrice(price) {
    return Number(price).toLocaleString('vi-VN') + '₫';
}

function getProductById(id) {
    const productId = parseInt(id);
    return products.find((product) => product.id === productId);
}

function getCategoryLabel(category) {
    const categoryMap = {
        basic: 'Co ban',
        standard: 'Tieu chuan',
        premium: 'Premium',
        'ultra-premium': 'Ultra Premium'
    };

    return categoryMap[category] || 'Khac';
}
