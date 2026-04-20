let products = JSON.parse(localStorage.getItem("products")) || [];
let invoices = JSON.parse(localStorage.getItem("invoices")) || [];
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let currentProduct = null;

/* ===== CAMBIO DE SECCIÓN ===== */
function showSection(id) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* ===== AGREGAR PRODUCTO ===== */
function addProduct() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const stock = document.getElementById("stock").value;

    if (name === "" || price === "" || stock === "") {
        alert("Completa todos los campos");
        return;
    }

    const productList = document.getElementById("productList");

    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
        <h3>💊 ${name}</h3>
        <p>Producto de farmacia</p>
        <div class="info-boxes">
            <div class="price-box">$${Number(price).toLocaleString()}</div>
            <div class="stock-box">Stock: ${Number(stock).toLocaleString()}</div>
        </div>
    `;

    productList.appendChild(card);

    // Limpiar inputs
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
}

/* ===== RENDER PRODUCTOS ===== */
function renderProducts() {
    let div = document.getElementById("productList");
    div.innerHTML = "";

    products.forEach(p => {
        div.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>💰 $${p.price}</p>
                <p>📦 ${p.stock}</p>
            </div>
        `;
    });
}

/* ===== RENDER FACTURAS ===== */
function renderInvoices() {
    let div = document.getElementById("invoiceList");
    div.innerHTML = "";

    invoices.forEach(i => {
        div.innerHTML += `
            <div class="invoice">
                <div class="left">
                    <strong>${i.client}</strong>
                    <small>${i.date}</small>
                </div>
                <div class="right">
                    <div class="price">$${i.total.toLocaleString()}</div>
                    <div class="extra">Pagó: $${i.paid.toLocaleString()}</div>
                    <div class="extra">Cambio: $${i.change.toLocaleString()}</div>
                </div>
            </div>
        `;
    });
}

/* ===== RENDER CLIENTES ===== */
function renderClients() {
    let div = document.getElementById("clientList");
    div.innerHTML = "";

    clients.forEach(c => {
        div.innerHTML += `
            <div class="product">
                👤 ${c.name}
            </div>
        `;
    });
}

/* ===== DASHBOARD ===== */
function updateDashboard() {
    document.getElementById("totalFacturas").innerText = 142;
    document.getElementById("clientes").innerText = 38;
    document.getElementById("ingresos").innerText = "$4.528.000";
}

/* ===== MODAL COMPRA ===== */
function openBuyForm(name, price) {
    currentProduct = { name, price };
    document.getElementById("buyModal").style.display = "flex";
    document.getElementById("productSelected").innerText =
        `${name} - $${price.toLocaleString()}`;
}

function closeModal() {
    document.getElementById("buyModal").style.display = "none";
}

/* ===== CONFIRMAR COMPRA ===== */
function confirmPurchase() {
    if (!currentProduct) {
        alert("Selecciona un producto primero");
        return;
    }

    const name = document.getElementById("fullName").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const money = Number(document.getElementById("money").value);

    if (!name || !cedula || !email || !phone || !money) {
        alert("Completa todos los campos");
        return;
    }

    if (money < currentProduct.price) {
        alert("Dinero insuficiente");
        return;
    }

    alert("✅ Compra finalizada");
    closeModal();
}

/* ===== INIT ===== */
window.onload = function () {
    renderProducts();
    renderInvoices();
    renderClients();
    updateDashboard();
};
