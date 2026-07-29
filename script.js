// ==============================
// Mahmeera Jewelry WhatsApp Order
// ==============================

// Your WhatsApp Number
const whatsappNumber = "923192940813";

// Select all order buttons
const orderButtons = document.querySelectorAll(".order-btn");

// Add click event
orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.name;
        const productBrand = this.dataset.brand;
        const productPrice = this.dataset.price;
        const productCode = this.dataset.code;

        const message =
`💎 Hello Mahmeera Jewelry!

I would like to order this jewelry item.

💍 Product: ${productName}
🏷️ Brand: ${productBrand}
💰 Price: ${productPrice}
🔖 Product Code: ${productCode}

Please provide:

✨ Availability
📏 Size (if applicable)
🎨 Available Colors
🚚 Delivery Charges
💳 Payment Method

Thank You 😊`;

        const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

});