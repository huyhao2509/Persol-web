// Chạy: node --test
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function loadApp(stored = {}) {
    const context = vm.createContext({
        document: { addEventListener() {}, querySelector: () => null },
        localStorage: {
            getItem: (key) => stored[key] ?? null,
            setItem: (key, value) => { stored[key] = value; }
        }
    });
    ['products', 'cart', 'filter'].forEach((name) => {
        vm.runInContext(readFileSync(join(__dirname, `../asset/js/${name}.js`), 'utf8'), context);
    });
    return (code) => vm.runInContext(code, context);
}

test('tìm kiếm không phân biệt dấu', () => {
    const run = loadApp();
    assert.equal(run(`filterBySearch(products, 'da tinh nang').length`), 1);
    assert.equal(run(`filterBySearch(products, 'Đa tính năng').length`), 1);
});

test('mỗi sản phẩm chỉ thuộc một khoảng giá', () => {
    const run = loadApp();
    const ranges = ['0-1000000', '1000000-5000000', '5000000-10000000', '10000000-'];
    const counts = ranges.map((range) => run(`filterByPrice(products, '${range}').length`));
    assert.deepEqual(counts, [2, 5, 2, 3]);
});

test('giỏ hàng bỏ qua dữ liệu lưu bị hỏng', () => {
    assert.equal(loadApp({ cart: '{hỏng' })('cart.items.length'), 0);

    const run = loadApp({ cart: '[{"id":1,"price":1,"quantity":2},{"id":999},null]' });
    assert.equal(run('cart.getItemCount()'), 2);
    assert.equal(run('cart.getTotal()'), 13860000);
});
