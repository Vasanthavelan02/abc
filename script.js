let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart function
function addToCart(productName, price) {

    let existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.qty += 1;
        existingProduct.totalPrice += price;
    } else {
        cart.push({
            name: productName,
            price: price,
            image:image, // Default image if not provided  
            qty: 1,
            totalPrice: price
        });
    }

    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart 🛒");
}