document.addEventListener('DOMContentLoaded', function() {
    loadCartFromURL();
});

function loadCartFromURL() {
    const params = new URLSearchParams(window.location.search);
    const cartData = params.get('cart');

    if (!cartData) {
        document.getElementById('cart-list-container').innerHTML = "<p style='text-align:center'>No items in cart.</p>";
        return;
    }

    const cart = JSON.parse(cartData);

    let displayHTML = '';
    let totalItems = 0;
    let totalPrice = 0;

    for (let i = 0; i < menus.length; i++) {
        const menu = menus[i];
        for (let j = 0; j < menu.variants.length; j++) {
            const qty = cart[i][j];
            
            if (qty > 0) {
                const variant = menu.variants[j];
                // Format nama item
                const itemName = variant.description ? `${menu.name} - ${variant.description}` : menu.name;
                const price = variant.price;
                const subtotal = qty * price;

                totalItems += qty;
                totalPrice += subtotal;

                const priceFormatted = price.toLocaleString('en-US');
                const subtotalFormatted = subtotal.toLocaleString('en-US');

                displayHTML += `
                    <div class="order-item">
                        <div class="item-left">
                            <span class="item-name">${itemName}</span>
                            <span class="item-qty">${qty}x ${priceFormatted}</span>
                        </div>
                        <div class="item-right">${subtotalFormatted}</div>
                    </div>
                `;
            }
        }
    }

    if (displayHTML === '') {
        document.getElementById('cart-list-container').innerHTML = "<p style='text-align:center; padding:20px;'>Cart is empty.</p>";
        document.getElementById('total-item-count').textContent = "0 Total";
        document.getElementById('total-price-display').textContent = "0";
        return;
    }

    document.getElementById('cart-list-container').innerHTML = displayHTML;
    document.getElementById('total-item-count').textContent = `${totalItems} Total`;
    document.getElementById('total-price-display').textContent = `${totalPrice.toLocaleString('en-US')}`;
}

// Fungsi tombol FINALIZE ORDER
function finalizeOrder() {
    const totalText = document.getElementById('total-price-display').textContent;
    
    const userConfirmed = confirm(`Apakah Anda yakin ingin menyelesaikan pesanan ini?\nTotal: ${totalText}`);
    
    if (userConfirmed) {
        alert(`Checkout successful! Your order totaling ${totalText} has been placed. Thank you!`);
        
    }
}