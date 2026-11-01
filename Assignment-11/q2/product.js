
const API_URL = "https://dummyjson.com/products";

const container = document.getElementById("productContainer");
const status = document.getElementById("status");

// get -> to fetch products
fetch(API_URL)
    .then((response) => {

        console.log("Response Status:", response.status);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        return response.json();
    })

    .then((data) => {

        const products = data.products;

        // Display brand 
        console.log("First Product Brand:", products[0].brand);

        // Display  six products
        const selectedProducts = products.slice(0, 6);

        status.textContent = "Products loaded successfully!";

        selectedProducts.forEach((product) => {

            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.thumbnail}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p>Brand: ${product.brand || "Not available"}</p>

                <p class="price">$${product.price}</p>
            `;

            container.appendChild(card);
        });
    })

    .catch((error) => {

        console.log("Error:", error);

        status.textContent = "Unable to load products. Please try again.";
    });
