// ==============================
// Mahmeera Jewelry Instagram Order
// ==============================

// Your Instagram Profile
const instagramURL = "https://www.instagram.com/mahmeeraofficial.0/";

// Select all order buttons
const orderButtons = document.querySelectorAll(".order-btn");

// Add click event
orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productName = this.dataset.name;
        const productBrand = this.dataset.brand;
        const productPrice = this.dataset.price;
        const productCode = this.dataset.code;

        // Open Instagram Profile
        window.open(instagramURL, "_blank");

        // Show Message
        setTimeout(() => {
            alert(
`📩 Please send us a DM on Instagram.

Product: ${productName}
Brand: ${productBrand}
Price: ${productPrice}
Code: ${productCode}

Instagram:
@mahmeeraofficial.0`
            );
        }, 500);

    });

});