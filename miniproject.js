let products = JSON.parse(localStorage.getItem("products")) || [];
let idCounter = Number(localStorage.getItem("idCounter")) || 1;
let editingId = false;
const nameInput = document.getElementById("productName");
const categoryInput = document.getElementById("productCategory");
const priceInput = document.getElementById("productPrice");
const quantityInput = document.getElementById("productQuantity");
const descriptionInput = document.getElementById("productDescription");
const formatter = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
});
productForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const description = document.getElementById('productDescription').value.trim();
    if(!name || !category || isNaN(price) || isNaN(quantity)) {
        alert("Không được để trống! Vui lòng nhập đầy đủ thông tin.");
        return;
    }
    if(price < 0 || quantity < 0) {
        alert('Giá và số lượng phải >= 0!');
        return;
    }
    if(editingId) {
        let index = products.findIndex(p => p.id === editingId);
        products[index] = { ...products[index], name, category, price, quantity, description };
        editingId = false;
    } else {
        let newProduct = {
            id: idCounter++,
            name, 
            category, 
            price, 
            quantity, 
            description
        };
        products.push(newProduct);
    }
    saveToLocalStorage();
    resetForm();
    renderProducts(products);
});
function saveToLocalStorage() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("idCounter", idCounter);
}
function resetForm() {
    document.getElementById("productForm").reset();
    editingId = false;
    document.getElementById("formTitle").innerText = "Thêm Sản Phẩm Mới";
    document.getElementById("submitBtn").innerText = "➕ Thêm Sản Phẩm";
    const cancelBtn = document.getElementById("cancelBtn");
    if(cancelBtn) {
        cancelBtn.style.display = "none";
    }
}
const cancelBtn = document.getElementById("cancelBtn");
if(cancelBtn) {
    cancelBtn.addEventListener("click", resetForm);
}
function startEdit(id) {
    editingId = id;
    let selectedProduct = products.find(function(p) {
        return p.id === id;
    });
    if(!selectedProduct) {
        return;
    } 
    nameInput.value = selectedProduct.name;
    categoryInput.value = selectedProduct.category;
    priceInput.value = selectedProduct.price;
    quantityInput.value = selectedProduct.quantity;
    descriptionInput.value = selectedProduct.description;
    document.getElementById("formTitle").innerText = "Chỉnh Sửa Sản Phẩm";
    document.getElementById("submitBtn").innerText = "💾 Cập Nhật Sản Phẩm";
    const cancelBtn = document.getElementById("cancelBtn");
    if(cancelBtn) {
        cancelBtn.style.display = "inline-block";
    }
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function renderProducts(data) {
    let tableBody = document.getElementById("productTableBody");
    if(data.length === 0) {
        tableBody.innerHTML = `<div class="empty-state-icon">📦</div>
                    <div class="empty-state-text">
                        Chưa có sản phẩm nào. Hãy thêm sản phẩm mới!
                    </div>`;
        updateStatistics();
        return;
    }
    let row = "";
    for(let i = 0; i < data.length; i++) {
        let item = data[i];
        let quantityClass = ""; 
        if(item.quantity < 10) {
            quantityClass = "low-stock";
        } else {
            quantityClass = "";
        }
        row += `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${formatter.format(item.price)}</td>
                <td class="${quantityClass}">${item.quantity}</td>
                <td>${item.description}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-edit" onclick="startEdit(${item.id})">✏️ Sửa
                        </button>
                        <button class="btn-delete" onclick="deleteProduct(${item.id})">🗑️ Xóa
                        </button>
                    </div>
                </td>
            </tr>
        `; 
    }
    tableBody.innerHTML = row;
    updateStatistics();
}
function updateStatistics() {
    let totalItems = products.length;
    let totalQuantity = 0;
    let totalValue = 0;
    for(let i = 0; i < products.length; i++) {
        let item = products[i];
        totalQuantity += Number(item.quantity);
        totalValue += (Number(item.price) * Number(item.quantity));
    }
    document.getElementById("totalProducts").innerText = totalItems;
    document.getElementById("totalQuantity").innerText = totalQuantity;
    document.getElementById("totalValue").innerText = formatter.format(totalValue);
}
function deleteProduct(id) {
    let productToDelete = products.find(p => p.id === id);
    if(!productToDelete) {
        return;
    } 
    let confirmed = confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${productToDelete.name}"?`);
    if(confirmed) {
        products = products.filter(p => p.id !== id);
        if(editingId === id) {
            resetForm();
        }
        saveToLocalStorage();
        renderProducts(products);
    }
}
function clearAllProducts() {
    let confirmed = confirm("Bạn có chắc chắn muốn xóa TẤT CẢ sản phẩm? Hành động này không thể hoàn tác!");
    if(confirmed) {
        products = [];
        idCounter = 1;
        resetForm();
        saveToLocalStorage();
        renderProducts(products);
        alert("Đã xóa tất cả sản phẩm!");
    }
}
document.getElementById("clearAllBtn").addEventListener("click", clearAllProducts);
function handleFilter() {
    const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    const selectedCategory = document.getElementById("filterCategory").value;
    let filteredResults = products.filter(p => {
        let searchResult = p.name.toLowerCase().includes(keyword) || 
                              p.description.toLowerCase().includes(keyword);
        let categoryResult = selectedCategory === "" || p.category === selectedCategory;
        return searchResult && categoryResult;
    });
    renderProducts(filteredResults);
}
document.getElementById("searchInput").addEventListener("input", handleFilter);
document.getElementById("filterCategory").addEventListener("change", handleFilter);
renderProducts(products);