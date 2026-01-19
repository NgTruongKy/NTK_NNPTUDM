//CÂU 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

console.log("=== CÂU 1: Constructor function Product ===");
console.log("Constructor Product đã được khai báo thành công!\n");

//CÂU 2: Khởi tạo mảng products
const products = [
  new Product(1, "Laptop Dell", 50, 5, "Electronics", true),
  new Product(2, "USB Cable", 15, 20, "Accessories", true),
  new Product(3, "Mouse Logitech", 25, 0, "Accessories", false),
  new Product(4, "Keyboard Mechanical", 100, 3, "Electronics", true),
  new Product(5, "Phone Stand", 12, 15, "Accessories", true),
  new Product(6, "Monitor LG", 200, 2, "Electronics", true),
];

console.log("=== CÂU 2: Mảng products với ít nhất 5 sản phẩm ===");
console.log("Các sản phẩm:");
console.table(products);
console.log(`Tổng số sản phẩm: ${products.length}`);
console.log(`Danh mục: Electronics, Accessories\n`);

//CÂU 3: Tạo mảng mới chỉ chứa name và price
const productNamePrice = products.map(product => ({
  name: product.name,
  price: product.price
}));

console.log("=== CÂU 3: Mảng chỉ chứa name và price ===");
console.table(productNamePrice);
console.log();

//CÂU 4: Lọc sản phẩm còn hàng (quantity > 0)
const inStockProducts = products.filter(product => product.quantity > 0);

console.log("=== CÂU 4: Sản phẩm còn hàng trong kho ===");
console.log(`Số sản phẩm còn hàng: ${inStockProducts.length}`);
console.table(inStockProducts);
console.log();

//CÂU 5: Kiểm tra có sản phẩm giá > 30 hay không
const hasPriceAbove30 = products.some(product => product.price > 30);

console.log("=== CÂU 5: Kiểm tra sản phẩm có giá trên 30 ===");
console.log(`Có ít nhất một sản phẩm giá > 30: ${hasPriceAbove30}`);
if (hasPriceAbove30) {
  const expensiveProducts = products.filter(p => p.price > 30);
  console.log("Sản phẩm có giá > 30:");
  console.table(expensiveProducts);
}
console.log();

//CÂU 6: Kiểm tra tất cả "Accessories" đang bán
const allAccessoriesAvailable = products.every(product => 
  product.category !== "Accessories" || product.isAvailable
);

console.log("=== CÂU 6: Kiểm tra tất cả sản phẩm Accessories đang bán ===");
console.log(`Tất cả sản phẩm Accessories đang được bán: ${allAccessoriesAvailable}`);
const accessories = products.filter(p => p.category === "Accessories");
console.log("Danh sách Accessories:");
console.table(accessories);
console.log();

//CÂU 7: Tính tổng giá trị kho hàng
const totalInventoryValue = products.reduce((total, product) => {
  return total + (product.price * product.quantity);
}, 0);

console.log("=== CÂU 7: Tính tổng giá trị kho hàng ===");
console.log("Chi tiết giá trị từng sản phẩm:");
products.forEach(product => {
  const value = product.price * product.quantity;
  console.log(`  ${product.name}: ${product.price} × ${product.quantity} = ${value}`);
});
console.log(`Tổng giá trị kho hàng: ${totalInventoryValue}\n`);

//CÂU 8: Dùng for...of duyệt và in ra
console.log("=== CÂU 8: Dùng for...of duyệt mảng ===");
for (const product of products) {
  console.log(`${product.name} - ${product.category} - ${product.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}
console.log();

//CÂU 9: Dùng for...in in tên thuộc tính và giá trị
console.log("=== CÂU 9: Dùng for...in với sản phẩm đầu tiên ===");
const firstProduct = products[0];
console.log(`Các thuộc tính của sản phẩm "${firstProduct.name}":`);
for (const property in firstProduct) {
  console.log(`  ${property}: ${firstProduct[property]}`);
}
console.log();

//CÂU 10: Danh sách tên sản phẩm đang bán và còn hàng
const availableAndInStock = products
  .filter(product => product.isAvailable && product.quantity > 0)
  .map(product => product.name);

console.log("=== CÂU 10: Sản phẩm đang bán và còn hàng ===");
console.log("Danh sách tên sản phẩm:");
console.log(availableAndInStock);
console.log(`Tổng số: ${availableAndInStock.length} sản phẩm`);
