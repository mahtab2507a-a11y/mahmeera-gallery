// ==============================
// Mahmeera WhatsApp Order Script
// ==============================

// Your WhatsApp Number
const whatsappNumber = "923192940813";

// Select all order buttons
const orderButtons = document.querySelectorAll(".order-btn");

// Add click event to every button
orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.name;
        const productBrand = this.dataset.brand;
        const productPrice = this.dataset.price;
        const productCode = this.dataset.code;

        const message =
`🛍️ Hello Mahmeera!

I want to order this product.

📦 Product Name: ${productName}
🏷️ Brand: ${productBrand}
💰 Price: ${productPrice}
🔖 Product Code: ${productCode}

Please tell me:

✅ Available Sizes
✅ Available Colors
✅ Delivery Charges
✅ Payment Method

Thank You 😊`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

});