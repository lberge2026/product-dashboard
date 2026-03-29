function fetchProductsThen() { // Fetch products using .then() with error handling  
    fetch('https://www.course-api.com/javascript-store-products')
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
        })
        .catch(handleError);
}

async function fetchProductsAsync() { // Fetch products using async/await with error handling
    try {
        const response = await fetch('https://www.course-api.com/javascript-store-products');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        displayProducts(data);
    } catch (error) {
        handleError(error);
    }
}

function displayProducts(products) {
    const productContainer = document.getElementById('product-container');
    productContainer.innerHTML = '';
    // Show only the first 5 products
    products.slice(0, 5).forEach((product) => {
        // API returns product fields in product.fields
        const { name, price, image } = product.fields;
        const imgUrl = image && image[0] && image[0].url ? image[0].url : '';
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${imgUrl}" alt="${name}">
            <h2>${name}</h2>
            <p class="price">$${(price / 100).toFixed(2)}</p>
        `;
        productContainer.appendChild(productCard);
    });
}
function handleError(error) { // Display error message in the UI
    const productContainer = document.getElementById('product-container');
    productContainer.innerHTML = `<p class="error">Error fetching products: ${error.message}</p>`;
}

fetchProductsThen();
fetchProductsAsync();
//called functions to fetch products using both methods