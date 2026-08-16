// =========================================================
// PRODUCT DATA
// =========================================================

const products = [

    // ================= PRODUCT 1 =================

    {
        id: 1,
        name: "Kanjivaram Silk Saree",
        price: 4999,
        category: "PREMIUM SILK COLLECTION",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
        material: "Pure Silk",
        colour: "Red & Gold",
        occasion: "Wedding",
        description:
            "A beautiful Kanjivaram silk saree selected for elegance, comfort and timeless traditional style. Perfect for weddings, festivals and special celebrations."
    },


    // ================= PRODUCT 2 =================

    {
        id: 2,
        name: "Elegant Cotton Saree",
        price: 1999,
        category: "COTTON COLLECTION",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
        material: "Cotton",
        colour: "Black & Gold",
        occasion: "Daily Wear",
        description:
            "A comfortable cotton saree designed for everyday elegance. Lightweight, breathable and suitable for work, casual occasions and family gatherings."
    },


    // ================= PRODUCT 3 =================

    {
        id: 3,
        name: "Wine Party Wear Saree",
        price: 3999,
        category: "PARTY WEAR COLLECTION",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
        material: "Designer Silk",
        colour: "Wine",
        occasion: "Party & Festive",
        description:
            "A stylish wine-coloured party wear saree designed to make a statement. Perfect for parties, festive celebrations and special evenings."
    },


    // ================= PRODUCT 4 =================

    {
        id: 4,
        name: "Classic Daily Saree",
        price: 1499,
        category: "DAILY WEAR COLLECTION",
        image: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf3b?auto=format&fit=crop&w=800&q=80",
        material: "Cotton",
        colour: "Traditional",
        occasion: "Daily Wear",
        description:
            "A lightweight and comfortable daily wear saree designed for effortless elegance. Perfect for everyday use and casual occasions."
    },


    // ================= PRODUCT 5 =================

    {
        id: 5,
        name: "Banarasi Silk Saree",
        price: 4999,
        category: "PREMIUM SILK COLLECTION",
        image: "https://wholetex.sgp1.cdn.digitaloceanspaces.com/full/wl-2099-banarasi-satin-silk-saree-8423.jpg",
        material: "Banarasi Silk",
        colour: "Traditional",
        occasion: "Wedding & Festive",
        description:
            "A beautiful Banarasi silk saree featuring a traditional design and elegant finish. Perfect for weddings, festivals and important celebrations."
    },


    // ================= PRODUCT 6 =================

    {
        id: 6,
        name: "Cotton Handloom Saree",
        price: 2499,
        category: "COTTON COLLECTION",
        image: "https://www.gitagged.com/wp-content/uploads/2020/10/ILK-SAR-004-P28-05-1.jpg",
        material: "Handloom Cotton",
        colour: "Traditional",
        occasion: "Daily Wear",
        description:
            "A comfortable handloom cotton saree combining traditional craftsmanship with everyday comfort. Ideal for work, casual occasions and family gatherings."
    },


    // ================= PRODUCT 7 =================

    {
        id: 7,
        name: "Designer Party Wear Saree",
        price: 3499,
        category: "PARTY WEAR COLLECTION",
        image: "https://image.suratwholesaleshop.com/data/2024y/August/52337/Pink-Soft%20Silk-Party%20Wear-Printed-Saree-RANGREZZA-177001.jpg",
        material: "Soft Silk",
        colour: "Pink",
        occasion: "Party & Festive",
        description:
            "A designer party wear saree created for festive celebrations and special occasions. Its elegant design adds a stylish touch to your look."
    },


    // ================= PRODUCT 8 =================

    {
        id: 8,
        name: "Daily Wear Cotton Saree",
        price: 1799,
        category: "DAILY WEAR COLLECTION",
        image: "https://thecrazystore.in/wp-content/uploads/2025/11/Untitled-Session131182-T-scaled.jpg",
        material: "Cotton",
        colour: "Traditional",
        occasion: "Daily Wear",
        description:
            "A lightweight cotton saree designed for comfortable everyday wear. Perfect for work, casual outings and regular family occasions."
    }

];


// =========================================================
// GET PRODUCT ID FROM URL
// =========================================================

const urlParams =
    new URLSearchParams(window.location.search);

const productId =
    Number(urlParams.get("id"));


// =========================================================
// FIND PRODUCT
// =========================================================

const product =
    products.find(function(item) {

        return item.id === productId;

    });


// =========================================================
// PRODUCT ELEMENTS
// =========================================================

const productName =
    document.getElementById("product-name");

const productPrice =
    document.getElementById("product-price");

const productImage =
    document.getElementById("product-image");

const productCategory =
    document.querySelector(".product-category");

const productDescription =
    document.querySelector(".product-description");


// =========================================================
// DISPLAY PRODUCT
// =========================================================

if (!product) {

    document.querySelector(".product-details-page").innerHTML = `

        <div style="
            text-align: center;
            padding: 100px 20px;
        ">

            <h1>
                Product Not Found
            </h1>

            <p style="
                margin-top: 15px;
                color: #777;
            ">
                The product you are looking for does not exist.
            </p>

            <a
                href="index.html"
                style="
                    display: inline-block;
                    margin-top: 25px;
                    padding: 12px 25px;
                    background: #8f4054;
                    color: white;
                    border-radius: 5px;
                    text-decoration: none;
                "
            >
                Back to Shop
            </a>

        </div>

    `;

}


// =========================================================
// DISPLAY PRODUCT DETAILS
// =========================================================

else {

    // Product name

    productName.textContent =
        product.name;


    // Product price

    productPrice.textContent =
        "₹" + product.price.toLocaleString("en-IN");


    // Product image

    productImage.src =
        product.image;

    productImage.alt =
        product.name;


    // Product category

    productCategory.textContent =
        product.category;


    // Product description

    productDescription.textContent =
        product.description;


    // Product features

    const featureBoxes =
        document.querySelectorAll(
            ".product-features > div"
        );


    if (featureBoxes.length >= 4) {

        featureBoxes[0]
            .querySelector("span")
            .textContent =
            product.material;


        featureBoxes[1]
            .querySelector("span")
            .textContent =
            product.colour;


        featureBoxes[2]
            .querySelector("span")
            .textContent =
            product.occasion;

    }


    // =====================================================
    // UPDATE MRP
    // =====================================================

    const productMrp =
        document.querySelector(".product-mrp");


    if (productMrp) {

        const mrp =
            Math.round(product.price * 1.2);

        productMrp.textContent =
            "₹" + mrp.toLocaleString("en-IN");

    }


    // =====================================================
    // QUANTITY
    // =====================================================

    let quantity = 1;


    const quantityDisplay =
        document.getElementById("product-quantity");


    const increaseButton =
        document.getElementById("increase-product");


    const decreaseButton =
        document.getElementById("decrease-product");


    increaseButton.addEventListener(
        "click",
        function() {

            quantity++;

            quantityDisplay.textContent =
                quantity;

        }
    );


    decreaseButton.addEventListener(
        "click",
        function() {

            if (quantity > 1) {

                quantity--;

            }

            quantityDisplay.textContent =
                quantity;

        }
    );


    // =====================================================
    // WISHLIST
    // =====================================================

    const wishlist =
        document.getElementById("product-wishlist");


    wishlist.addEventListener(
        "click",
        function() {

            if (
                wishlist.textContent.trim()
                === "♡"
            ) {

                wishlist.textContent =
                    "♥";

                wishlist.style.color =
                    "#8f4054";

            }

            else {

                wishlist.textContent =
                    "♡";

                wishlist.style.color =
                    "black";

            }

        }
    );


    // =====================================================
    // ADD TO CART
    // =====================================================

    const addToCartButton =
        document.getElementById(
            "add-product-cart"
        );


    addToCartButton.addEventListener(
        "click",
        function() {

            let cart =
                JSON.parse(
                    localStorage.getItem(
                        "vastraa-cart"
                    )
                ) || [];


            // Find existing product

            const existingProduct =
                cart.find(function(item) {

                    return item.id === product.id;

                });


            if (existingProduct) {

                existingProduct.quantity +=
                    quantity;

            }

            else {

                cart.push({

                    ...product,

                    quantity: quantity

                });

            }


            // Save cart

            localStorage.setItem(
                "vastraa-cart",
                JSON.stringify(cart)
            );


            // Update cart count

            updateCartCount();


            alert(
                product.name +
                " added to cart!"
            );

        }
    );

}


// =========================================================
// CART COUNT
// =========================================================

function updateCartCount() {

    const cartCount =
        document.getElementById(
            "cart-count"
        );


    if (!cartCount) {

        return;

    }


    const cart =
        JSON.parse(
            localStorage.getItem(
                "vastraa-cart"
            )
        ) || [];


    const totalQuantity =
        cart.reduce(
            function(total, item) {

                return total +
                    (item.quantity || 0);

            },
            0
        );


    cartCount.textContent =
        totalQuantity;

}


// =========================================================
// INITIAL CART COUNT
// =========================================================

updateCartCount();