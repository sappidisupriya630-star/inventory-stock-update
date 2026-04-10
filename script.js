let inventory = [];

// 🔹 Change quantity using arrow buttons
function changeQty(type, value) {
    let input = type === "add"
        ? document.getElementById("productQty")
        : document.getElementById("sellQty");

    let current = parseInt(input.value) || 0;
    current += value;

    if (current < 1) current = 1;
    input.value = current;
}

// 🔹 Show product image dynamically while typing
function showImage() {
    let name = document.getElementById("productName").value.toLowerCase();
    let img = document.getElementById("previewImg");

    if (name.includes("laptop")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/2920/2920277.png";
    } 
    else if (name.includes("mouse")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/3523/3523063.png";
    } 
    else if (name.includes("keyboard")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/103/103776.png";
    } 
    else if (name.includes("phone")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/15/15874.png";
    } 
    else if (name.includes("tablet")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/888/888857.png";
    } 
    else if (name.includes("printer")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/3063/3063820.png";
    } 
    else if (name.includes("camera")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/1042/1042339.png";
    } 
    else if (name.includes("speaker")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/727/727240.png";
    } 
    else if (name.includes("headphones")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/597/597177.png";
    } 
    else if (name.includes("watch")) {
        img.src = "https://cdn-icons-png.flaticon.com/512/747/747310.png";
    } 
    else {
        // Default image
        img.src = "https://cdn-icons-png.flaticon.com/512/565/565547.png";
    }
}

// 🔹 Add product to inventory
function addProduct() {
    let name = document.getElementById("productName").value.trim();
    let qty = parseInt(document.getElementById("productQty").value);

    if (name === "" || isNaN(qty)) {
        alert("Enter valid details");
        return;
    }

    let product = inventory.find(p => p.name.toLowerCase() === name.toLowerCase());

    if (product) {
        product.qty += qty;
    } else {
        inventory.push({ name: name, qty: qty });
    }

    clearInputs();
    updateTable();
}

// 🔹 Sell product (Trigger-like logic)
function sellProduct() {
    let name = document.getElementById("sellName").value.trim();
    let qty = parseInt(document.getElementById("sellQty").value);

    let product = inventory.find(p => p.name.toLowerCase() === name.toLowerCase());

    if (!product) {
        alert("Product not found");
        return;
    }

    if (product.qty < qty) {
        alert("Not enough stock");
        return;
    }

    product.qty -= qty; // similar to DB trigger

    clearInputs();
    updateTable();
}

// 🔹 Update inventory table
function updateTable() {
    let table = document.querySelector("#inventoryTable tbody");
    table.innerHTML = "";

    inventory.forEach(p => {
        let row = `
            <tr>
                <td>${p.name}</td>
                <td>${p.qty}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

// 🔹 Clear input fields
function clearInputs() {
    document.getElementById("productName").value = "";
    document.getElementById("productQty").value = 1;
    document.getElementById("sellName").value = "";
    document.getElementById("sellQty").value = 1;
    document.getElementById("previewImg").src = "";
}
