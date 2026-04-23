// e.g. When there are 4 menus with 2 variants each,
// then the cart variable will be like this: 
// [[0, 0], [0, 0], [0, 0], [0, 0]]
let cart = [];

setupCart();
renderMenus();

function substractQty(menuIndex, variantIndex) {
    cart[menuIndex][variantIndex] -= 1;

    if (cart[menuIndex][variantIndex] < 0) {
        cart[menuIndex][variantIndex] = 0;

        const menuName = menus[menuIndex].name;
        const variantName = menus[menuIndex].variants[variantIndex].description;
        const itemName = variantName ? `${menuName} - ${variantName}` : menuName;
        alert(`${itemName} cannot be less than 0`);
    }

    const id = `qty-${menuIndex}-${variantIndex}`;

    document.getElementById(id).innerHTML = cart[menuIndex][variantIndex];
}

function addQty(menuIndex, variantIndex) {
    const currentQty = cart[menuIndex][variantIndex];
    const maxStock = menus[menuIndex].variants[variantIndex].stock;

    // is it max yet ?
    if (currentQty + 1 > maxStock) {
        const menuName = menus[menuIndex].name;
        const variantName = menus[menuIndex].variants[variantIndex].description;
        const itemName = variantName ? `${menuName} - ${variantName}` : menuName;
        alert(`${itemName} stock is only ${maxStock}`);
        return;
    }

    cart[menuIndex][variantIndex] += 1;

    const id = `qty-${menuIndex}-${variantIndex}`;

    document.getElementById(id).innerHTML = cart[menuIndex][variantIndex];
}

function setupCart() {
    for (let i = 0; i < menus.length; i++) {
        let variantCart = [];
        for (let j = 0; j < menus[i].variants.length; j++) {
            variantCart.push(0);
        }
        cart.push(variantCart);
    }
}

function renderMenus() {
    let menuGrid = '';

    for (let i = 0; i < menus.length; i++) {
        let menuVariantList = '';
        for (let j = 0; j < menus[i].variants.length; j++) {

            const qtyId = `qty-${i}-${j}`;

            menuVariantList += `
                <div class="menu-price-row">
                    <div class="price-description">${menus[i].variants[j].description}</div>
                    <div class="price-and-qty">
                        <h3 class="price">${menus[i].variants[j].price}</h3>
                        <button onclick="substractQty(${i}, ${j})">
                            <span class="material-symbols-outlined">
                                do_not_disturb_on
                            </span>
                        </button>
                        <span class="qty" id="${qtyId}">0</span>
                        <button onclick="addQty(${i}, ${j})">
                            <span class="material-symbols-outlined">
                                add_circle
                            </span>
                        </button>
                    </div>
                </div>
            `;
        }

        menuGrid += `
            <div class="menu-card">
                <img src="${menus[i].photoUrl}" alt="${menus[i].name}" id="pic">
                <h3 class="menu-name">${menus[i].name}</h3>
                <p class="menu-description">${menus[i].description}</p>
                ${menuVariantList}
            </div>
        `;
    }

    document.getElementById('menu-grid').innerHTML = menuGrid;
}

// Calculate total price of all items in cart
function calculateTotalPrice() {
    let totalPrice = 0;
    for (let i = 0; i < cart.length; i++) {
        for (let j = 0; j < cart[i].length; j++) {
            const quantity = cart[i][j];
            const price = menus[i].variants[j].price;
            totalPrice += quantity * price;
        }
    }
    return totalPrice;
}

// Calculate total quantity of all items in cart
function calculateTotalQuantity() {
    let totalQty = 0;
    for (let i = 0; i < cart.length; i++) {
        for (let j = 0; j < cart[i].length; j++) {
            totalQty += cart[i][j];
        }
    }
    return totalQty;
}

// Build detailed order summary string
function buildOrderSummary() {
    let summary = "";
    let hasItems = false;
    
    for (let i = 0; i < cart.length; i++) {
        for (let j = 0; j < cart[i].length; j++) {
            const quantity = cart[i][j];
            if (quantity > 0) {
                hasItems = true;
                const menuName = menus[i].name;
                const variantName = menus[i].variants[j].description;
                const itemName = variantName ? `${menuName} (${variantName})` : menuName;
                const price = menus[i].variants[j].price;
                const subtotal = quantity * price;
                summary += `${quantity} x ${itemName} = $${subtotal}\n`;
            }
        }
    }
    
    if (!hasItems) {
        return "";
    }
    
    return summary;
}

// reset all quantity
function resetAllQuantities() {
    for (let i = 0; i < cart.length; i++) {
        for (let j = 0; j < cart[i].length; j++) {
            cart[i][j] = 0;
            const id = `qty-${i}-${j}`;
            const qtyElement = document.getElementById(id);
            if (qtyElement) {
                qtyElement.innerHTML = '0';
            }
        }
    }
}

// show total price & reset if confirmed
function checkout() {
    const totalQuantity = calculateTotalQuantity();
    
    if (totalQuantity === 0) {
        alert("Your cart is empty! Please add some items first.");
        return;
    }
    
    const totalPrice = calculateTotalPrice();
    const orderSummary = buildOrderSummary();
    
    const message = `${orderSummary}\n━━━━━━━━━━━━━━━━━━━━\nTotal: $${totalPrice}\n\nClick OK to checkout and reset your cart.`;
    
    const userConfirmed = confirm(message);
    
    if (userConfirmed) {
        resetAllQuantities();
        alert(`Checkout successful! Your order totaling $${totalPrice} has been placed. Thank you!`);
    }
}

// available globally
window.checkout = checkout;

// connecting function code to button
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.onclick = checkout;
    }
});