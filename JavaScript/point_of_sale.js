const products = [
    { id: 1, name: "Ayam Geprek", price: 17000, stock: 67 },
    { id: 2, name: "Bakso Urat", price: 16000, stock: 88 },
    { id: 3, name: "Cireng Bumbu Rujak", price: 8000, stock: 100 },
    { id: 4, name: "Donat Cokelat", price: 5000, stock: 100 },
    { id: 5, name: "Es Jeruk", price: 6000, stock: 120 },
    { id: 6, name: "Es Teh Manis", price: 5000, stock: 200 },
    { id: 7, name: "Jus Alpukat", price: 12000, stock: 70 },
    { id: 8, name: "Jus Mangga", price: 10000, stock: 80 },
    { id: 9, name: "Keripik Kentang", price: 10000, stock: 150 },
    { id: 10, name: "Kopi Hitam", price: 7000, stock: 100 }
];

const cart = {};

function formatRupiah(num) {
    return num.toLocaleString("id-ID");
}

function renderProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
            <div class="card">
                <h4>${p.name}</h4>
                <div class="price">Rp ${formatRupiah(p.price)}</div>
                <div class="stock">Stok: ${p.stock}</div>
                <button onclick="addToCart(${p.id})">+ Tambah</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (product.stock <= 0) {
        alert("Stok habis");
        return;
    }

    product.stock--; // ⬅️ kurangi stok nyata

    if (!cart[id]) cart[id] = 0;
    cart[id]++;

    renderProducts();
    renderCart();
}


function changeQty(id, delta) {
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    renderCart();
}

function clearCart() {
    for (let key in cart) delete cart[key];
    renderCart();
}

function removeItem(id) {
    delete cart[id];   // hapus langsung dari state
    renderCart();      // refresh UI
}


function renderCart() {
    const cartDiv = document.getElementById("cartItems");
    const totalSpan = document.getElementById("total");
    const itemCountSpan = document.getElementById("itemCount");

    cartDiv.innerHTML = "";
    let total = 0;
    let itemCount = 0;

    for (let id in cart) {
        const product = products.find(p => p.id == id);
        const qty = cart[id];

        itemCount += qty; // ⬅️ jumlah total item
        total += qty * product.price;

        cartDiv.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${product.name}</strong><br>
                    Rp ${formatRupiah(product.price)}
                </div>

                <div class="qty">
                    <button onclick="changeQty(${id}, -1)">-</button>
                    ${qty}
                    <button onclick="changeQty(${id}, 1)">+</button>
                </div>

                <button class="remove" onclick="removeItem(${id})">✕</button>
            </div>
        `;
    }

    totalSpan.textContent = formatRupiah(total);
    itemCountSpan.textContent = itemCount; // ⬅️ tampilkan jumlah
}


renderProducts();