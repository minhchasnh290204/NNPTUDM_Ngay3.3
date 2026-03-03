// 1. TẠO DỮ LIỆU MẪU (50 SẢN PHẨM)
const defaultData = [
    { id: 1, title: "Classic Red Hoodie", price: 25, img: "https://i.imgur.com/1twoaDy.jpeg", desc: "Chất liệu vải nỉ bông cao cấp, ấm áp." },
    { id: 2, title: "Wireless Gaming Mouse", price: 45, img: "https://i.imgur.com/ZANVnHE.jpeg", desc: "Độ nhạy 16000 DPI, LED RGB 16 triệu màu." },
    { id: 3, title: "Modern Sofa Set", price: 150, img: "https://i.imgur.com/Qphac99.jpeg", desc: "Sofa da nhập khẩu cho phòng khách sang trọng." },
    { id: 4, title: "Graphic T-Shirt Mountain", price: 18, img: "https://i.imgur.com/QkIa5tT.jpeg", desc: "Áo thun 100% cotton, in hình sắc nét." },
    { id: 5, title: "Holographic Soccer Cleats", price: 95, img: "https://i.imgur.com/qNOjJje.jpeg", desc: "Giày bóng đá chuyên nghiệp, bám sân cực tốt." },
    // Tạo thêm 45 sản phẩm tự động để đủ 50
    ...Array.from({ length: 45 }, (_, i) => {
        const id = i + 6;
        const types = ["Laptop", "Smartphone", "Table", "Shoes", "Watch", "Camera"];
        const type = types[i % types.length];
        return {
            id: id,
            title: `${type} Pro Edition #${id}`,
            price: Math.floor(Math.random() * 800) + 20,
            img: `https://picsum.photos/200/200?random=${id}`,
            desc: `Sản phẩm ${type} thế hệ mới, tích hợp công nghệ AI và linh kiện bền bỉ.`
        };
    })
];

// 2. KHỞI TẠO BIẾN
let products = JSON.parse(localStorage.getItem('adminProducts')) || defaultData;
let filteredData = [...products];
let currentPage = 1;
let rowsPerPage = 10;

// 3. HÀM HIỂN THỊ BẢNG
function renderTable() {
    const tableBody = document.getElementById('productTable');
    tableBody.innerHTML = "";

    // Logic Phân trang
    let start = (currentPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;
    let paginatedItems = filteredData.slice(start, end);

    paginatedItems.forEach(item => {
        const row = `
            <tr>
                <td class="text-center">
                    <img src="${item.img}" id="img-display-${item.id}" class="product-img shadow-sm">
                    <input type="text" class="form-control img-edit-input" value="${item.img}" 
                           onchange="updateItem(${item.id}, 'img', this.value)" placeholder="Dán link ảnh">
                </td>
                <td>
                    <input type="text" class="edit-input fw-bold text-dark" 
                           value="${item.title}" onchange="updateItem(${item.id}, 'title', this.value)">
                </td>
                <td>
                    <input type="number" class="edit-input price-style" 
                           value="${item.price}" onchange="updateItem(${item.id}, 'price', this.value)">
                </td>
                <td>
                    <textarea class="edit-input desc-style" rows="2" 
                              onchange="updateItem(${item.id}, 'desc', this.value)">${item.desc}</textarea>
                </td>
                <td class="text-center">
                    <button class="btn btn-outline-danger btn-sm fw-bold" onclick="deleteItem(${item.id})">XÓA</button>
                </td>
            </tr>`;
        tableBody.insertAdjacentHTML('beforeend', row);
    });
    renderPagination();
}

// 4. CẬP NHẬT (SỬA)
function updateItem(id, field, value) {
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) {
        products[idx][field] = field === 'price' ? parseFloat(value) : value;
        if(field === 'img') document.getElementById(`img-display-${id}`).src = value;
        saveData();
        console.log(`Đã cập nhật ID ${id}: ${field} = ${value}`);
    }
}

// 5. THÊM MỚI
function addNewProduct() {
    const title = document.getElementById('addTitle').value;
    const price = document.getElementById('addPrice').value;
    const img = document.getElementById('addImg').value || "https://via.placeholder.com/100";
    const desc = document.getElementById('addDesc').value;

    if (!title || !price) return alert("Vui lòng nhập Tên và Giá sản phẩm!");

    const newProd = { id: Date.now(), title, price: parseFloat(price), img, desc };
    products.unshift(newProd); // Thêm vào đầu danh sách
    saveData();
    
    // Reset form nhập
    document.getElementById('addTitle').value = "";
    document.getElementById('addPrice').value = "";
    document.getElementById('addImg').value = "";
    document.getElementById('addDesc').value = "";

    handleSearch();
}

// 6. XÓA SẢN PHẨM
function deleteItem(id) {
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) {
        products = products.filter(p => p.id !== id);
        saveData();
        handleSearch();
    }
}

// 7. TÌM KIẾM
function handleSearch() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    filteredData = products.filter(p => p.title.toLowerCase().includes(term));
    currentPage = 1;
    renderTable();
}

// 8. LƯU TRỮ LOCALSTORAGE
function saveData() {
    localStorage.setItem('adminProducts', JSON.stringify(products));
}

// 9. PHÂN TRANG
function renderPagination() {
    const count = Math.ceil(filteredData.length / rowsPerPage);
    const container = document.getElementById('paginationControl');
    container.innerHTML = "";

    for (let i = 1; i <= count; i++) {
        container.innerHTML += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" onclick="currentPage=${i}; renderTable()">${i}</a>
            </li>`;
    }
}

// Chạy khởi tạo
document.addEventListener('DOMContentLoaded', renderTable);
