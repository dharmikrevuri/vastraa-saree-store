// ========================================================
// PRODUCT DATA
// ========================================================

const products = [

    // ================= PRODUCT 1 =================

    {
        id: 1,
        name: "Kanjivaram Silk Saree",
        price: 4999,
        category: "silk",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
    },


    // ================= PRODUCT 2 =================

    {
        id: 2,
        name: "Elegant Cotton Saree",
        price: 1999,
        category: "cotton",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80"
    },


    // ================= PRODUCT 3 =================

    {
        id: 3,
        name: "Wine Party Wear Saree",
        price: 3999,
        category: "party",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
    },


    // ================= PRODUCT 4 =================

    {
        id: 4,
        name: "Classic Daily Saree",
        price: 1499,
        category: "daily",
        image: "https://images.unsplash.com/photo-1610030469668-8e9f641aaf3b?auto=format&fit=crop&w=600&q=80"
    },


    // ================= PRODUCT 5 =================

    {
        id: 5,
        name: "Banarasi Silk Saree",
        price: 4999,
        category: "silk",
        image: "https://wholetex.sgp1.cdn.digitaloceanspaces.com/full/wl-2099-banarasi-satin-silk-saree-8423.jpg"
    },


    // ================= PRODUCT 6 =================

    {
        id: 6,
        name: "Cotton Handloom Saree",
        price: 2499,
        category: "cotton",
        image: "https://www.gitagged.com/wp-content/uploads/2020/10/ILK-SAR-004-P28-05-1.jpg"
    },


    // ================= PRODUCT 7 =================

    {
        id: 7,
        name: "Designer Party Wear Saree",
        price: 3499,
        category: "party",
        image: "https://image.suratwholesaleshop.com/data/2024y/August/52337/Pink-Soft%20Silk-Party%20Wear-Printed-Saree-RANGREZZA-177001.jpg"
    },


    // ================= PRODUCT 8 =================

    {
        id: 8,
        name: "Daily Wear Cotton Saree",
        price: 1799,
        category: "daily",
        image: "https://thecrazystore.in/wp-content/uploads/2025/11/Untitled-Session131182-T-scaled.jpg"
    }

];


// ========================================================
// CART
// ========================================================

let cart =
    JSON.parse(
        localStorage.getItem("vastraa-cart")
    ) || [];


// ========================================================
// CART ELEMENTS
// ========================================================

const cartButtons =
    document.querySelectorAll(".add-cart");

const cartButton =
    document.getElementById("cart-button");

const cartCount =
    document.getElementById("cart-count");

const cartDrawer =
    document.getElementById("cart-drawer");

const cartOverlay =
    document.getElementById("cart-overlay");

const closeCart =
    document.getElementById("close-cart");

const cartItems =
    document.getElementById("cart-items");

const cartTotal =
    document.getElementById("cart-total");


// ========================================================
// WISHLIST
// ========================================================

const wishlistButtons =
    document.querySelectorAll(".wishlist");


wishlistButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function(event) {

            // Prevent product link from opening
            event.preventDefault();

            if (
                button.textContent.trim() === "♡"
            ) {

                button.textContent = "♥";

                button.style.color = "#8f4054";

            }

            else {

                button.textContent = "♡";

                button.style.color = "black";

            }

        }
    );

});


// ========================================================
// ADD PRODUCT TO CART
// ========================================================

cartButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function(event) {

            // Prevent the product link from opening
            event.preventDefault();

            // Find product card
            const productCard =
                button.closest(".product-card");


            if (!productCard) {

                return;

            }


            // Get product ID
            const productId =
                Number(productCard.dataset.id);


            // Find product
            const product =
                products.find(function(item) {

                    return item.id === productId;

                });


            if (!product) {

                return;

            }


            // Check existing product
            const existingProduct =
                cart.find(function(item) {

                    return item.id === product.id;

                });


            if (existingProduct) {

                existingProduct.quantity++;

            }

            else {

                cart.push({

                    ...product,

                    quantity: 1

                });

            }


            // Save cart
            saveCart();


            // Update cart
            renderCart();


            // Show message
            showMessage(
                product.name +
                " added to cart"
            );

        }
    );

});


// ========================================================
// SAVE CART
// ========================================================

function saveCart() {

    localStorage.setItem(
        "vastraa-cart",
        JSON.stringify(cart)
    );

}


// ========================================================
// UPDATE CART COUNT
// ========================================================

function updateCartCount() {

    if (!cartCount) {

        return;

    }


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


// ========================================================
// CALCULATE CART TOTAL
// ========================================================

function calculateCartTotal() {

    return cart.reduce(
        function(sum, item) {

            return sum +
                (
                    Number(item.price) *
                    Number(item.quantity)
                );

        },
        0
    );

}


// ========================================================
// DISPLAY CART
// ========================================================

function renderCart() {

    // Update cart count
    updateCartCount();


    // If cart elements are not on this page
    if (!cartItems || !cartTotal) {

        return;

    }


    // Empty cart
    if (cart.length === 0) {

        cartItems.innerHTML = `

            <p class="empty-cart">
                Your cart is empty.
            </p>

        `;


        cartTotal.textContent =
            "₹0";


        return;

    }


    // Display cart products
    cartItems.innerHTML =
        cart.map(
            function(item) {

                return `

                    <div
                        class="cart-item"
                        data-id="${item.id}"
                    >

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >


                        <div class="cart-item-info">

                            <h3>
                                ${item.name}
                            </h3>


                            <p>
                                ₹${Number(item.price).toLocaleString("en-IN")}
                            </p>


                            <div class="quantity-controls">

                                <button
                                    type="button"
                                    class="decrease-quantity"
                                    data-id="${item.id}"
                                >
                                    −
                                </button>


                                <span>
                                    ${item.quantity}
                                </span>


                                <button
                                    type="button"
                                    class="increase-quantity"
                                    data-id="${item.id}"
                                >
                                    +
                                </button>


                                <button
                                    type="button"
                                    class="remove-item"
                                    data-id="${item.id}"
                                    aria-label="Remove ${item.name}"
                                >
                                    🗑
                                </button>

                            </div>

                        </div>

                    </div>

                `;

            }
        ).join("");


    // Calculate total
    const total =
        calculateCartTotal();


    // Display total
    cartTotal.textContent =
        "₹" +
        total.toLocaleString("en-IN");

}


// ========================================================
// CART QUANTITY BUTTONS
// ========================================================

if (cartItems) {

    cartItems.addEventListener(
        "click",
        function(event) {

            const button =
                event.target.closest("button");


            if (!button) {

                return;

            }


            const productId =
                Number(button.dataset.id);


            const item =
                cart.find(function(product) {

                    return product.id === productId;

                });


            if (!item) {

                return;

            }


            // Increase quantity
            if (
                button.classList.contains(
                    "increase-quantity"
                )
            ) {

                item.quantity++;

            }


            // Decrease quantity
            if (
                button.classList.contains(
                    "decrease-quantity"
                )
            ) {

                item.quantity--;


                // Remove if quantity reaches zero
                if (item.quantity <= 0) {

                    cart =
                        cart.filter(
                            function(product) {

                                return product.id !==
                                    productId;

                            }
                        );

                }

            }


            // Remove product
            if (
                button.classList.contains(
                    "remove-item"
                )
            ) {

                cart =
                    cart.filter(
                        function(product) {

                            return product.id !==
                                productId;

                        }
                    );

            }


            // Save changes
            saveCart();


            // Update cart
            renderCart();

        }
    );

}


// ========================================================
// OPEN CART DRAWER
// ========================================================

if (cartButton) {

    cartButton.addEventListener(
        "click",
        function() {

            if (!cartDrawer) {

                return;

            }


            cartDrawer.classList.add(
                "active"
            );


            if (cartOverlay) {

                cartOverlay.classList.add(
                    "active"
                );

            }

        }
    );

}


// ========================================================
// CLOSE CART DRAWER
// ========================================================

function closeCartDrawer() {

    if (cartDrawer) {

        cartDrawer.classList.remove(
            "active"
        );

    }


    if (cartOverlay) {

        cartOverlay.classList.remove(
            "active"
        );

    }

}


if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartDrawer
    );

}


if (cartOverlay) {

    cartOverlay.addEventListener(
        "click",
        closeCartDrawer
    );

}


// ========================================================
// MESSAGE / TOAST
// ========================================================

function showMessage(message) {

    let messageBox =
        document.getElementById(
            "message-box"
        );


    // Create message box
    if (!messageBox) {

        messageBox =
            document.createElement("div");


        messageBox.id =
            "message-box";


        document.body.appendChild(
            messageBox
        );

    }


    messageBox.textContent =
        message;


    messageBox.classList.add(
        "show"
    );


    setTimeout(
        function() {

            messageBox.classList.remove(
                "show"
            );

        },
        2000
    );

}


// ========================================================
// INITIAL CART DISPLAY
// ========================================================

renderCart();


// ========================================================
// SEARCH & CATEGORY FILTERING
// ========================================================

const searchInput =
    document.getElementById(
        "search-input"
    );


const categoryButtons =
    document.querySelectorAll(
        ".category-button"
    );


const productCards =
    document.querySelectorAll(
        ".product-card"
    );


const loadMoreButton =
    document.getElementById(
        "load-more-btn"
    );


let productsToShow = 4;


const productContainer =
    document.querySelector(
        ".product-container"
    );


const sortProducts =
    document.getElementById(
        "sort-products"
    );


let selectedCategory =
    "all";


// ========================================================
// FILTER PRODUCTS
// ========================================================

function filterProducts() {

    if (!searchInput) {

        return;

    }


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    let visibleProducts = 0;


    productCards.forEach(
        function(card) {

            const productName =
                card
                    .querySelector("h3")
                    .textContent
                    .toLowerCase();


            const category =
                card.dataset.category;


            const matchesSearch =
                productName.includes(
                    searchText
                );


            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;


            if (
                matchesSearch &&
                matchesCategory
            ) {

                card.style.display = "";

                visibleProducts++;

            }

            else {

                card.style.display =
                    "none";

            }

        }
    );


    showNoProductsMessage(
        visibleProducts
    );

}


// ========================================================
// LOAD MORE PRODUCTS
// ========================================================

function loadMoreProducts() {

    productCards.forEach(
        function(card, index) {

            if (index < productsToShow) {

                card.style.display = "";

            }

            else {

                card.style.display =
                    "none";

            }

        }
    );


    if (
        !loadMoreButton
    ) {

        return;

    }


    if (
        productsToShow >=
        productCards.length
    ) {

        loadMoreButton.style.display =
            "none";

    }

    else {

        loadMoreButton.style.display =
            "block";

    }

}


// ========================================================
// LOAD MORE BUTTON
// ========================================================

if (loadMoreButton) {

    loadMoreButton.addEventListener(
        "click",
        function() {

            productsToShow += 4;

            loadMoreProducts();

        }
    );

}


// ========================================================
// INITIAL LOAD MORE
// ========================================================

if (productCards.length > 0) {

    loadMoreProducts();

}


// ========================================================
// SEARCH
// ========================================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function() {

            // Show all cards while searching
            productsToShow =
                productCards.length;


            filterProducts();

        }
    );

}


// ========================================================
// CATEGORY BUTTONS
// ========================================================

categoryButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                selectedCategory =
                    button.dataset.category;


                // Clear search when All is clicked
                if (
                    selectedCategory ===
                    "all"
                ) {

                    if (searchInput) {

                        searchInput.value = "";

                    }

                }


                // Show all matching products
                productsToShow =
                    productCards.length;


                // Remove active class
                categoryButtons.forEach(
                    function(btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                // Add active class
                button.classList.add(
                    "active"
                );


                // Apply filter
                filterProducts();

            }
        );

    }
);


// ========================================================
// PRODUCT SORTING
// ========================================================

function sortProductCards() {

    if (
        !sortProducts ||
        !productContainer
    ) {

        return;

    }


    const sortValue =
        sortProducts.value;


    const cards =
        Array.from(
            productContainer.querySelectorAll(
                ".product-card"
            )
        );


    cards.sort(
        function(cardA, cardB) {

            // ================= PRICE =================

            const priceA =
                Number(
                    cardA.dataset.price
                );


            const priceB =
                Number(
                    cardB.dataset.price
                );


            // ================= NAME =================

            const nameA =
                cardA
                    .querySelector("h3")
                    .textContent
                    .trim()
                    .toLowerCase();


            const nameB =
                cardB
                    .querySelector("h3")
                    .textContent
                    .trim()
                    .toLowerCase();


            // LOW → HIGH

            if (
                sortValue === "price-low"
            ) {

                return priceA - priceB;

            }


            // HIGH → LOW

            if (
                sortValue === "price-high"
            ) {

                return priceB - priceA;

            }


            // A → Z

            if (
                sortValue === "name-az"
            ) {

                return nameA.localeCompare(
                    nameB
                );

            }


            // Z → A

            if (
                sortValue === "name-za"
            ) {

                return nameB.localeCompare(
                    nameA
                );

            }


            // DEFAULT

            return 0;

        }
    );


    // Put sorted cards back
    cards.forEach(
        function(card) {

            productContainer.appendChild(
                card
            );

        }
    );


    // Re-apply Load More
    loadMoreProducts();

}


// ========================================================
// SORT EVENT
// ========================================================

if (sortProducts) {

    sortProducts.addEventListener(
        "change",
        function() {

            sortProductCards();

        }
    );

}


// ========================================================
// NO PRODUCTS MESSAGE
// ========================================================

function showNoProductsMessage(
    visibleProducts
) {

    if (!productContainer) {

        return;

    }


    let message =
        document.getElementById(
            "no-products-message"
        );


    if (
        visibleProducts === 0
    ) {

        if (!message) {

            message =
                document.createElement(
                    "p"
                );


            message.id =
                "no-products-message";


            message.className =
                "no-products";


            message.textContent =
                "No sarees found.";


            productContainer.appendChild(
                message
            );

        }

    }

    else {

        if (message) {

            message.remove();

        }

    }

}

// ========================================================
// PROCEED TO CHECKOUT
// ========================================================

const checkoutButton =
    document.getElementById("checkout-button");

if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        function() {

            if (cart.length === 0) {

                alert("Your cart is empty.");

                return;

            }

            window.location.href = "checkout.html";

        }
    );

}