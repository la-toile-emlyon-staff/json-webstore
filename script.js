const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
  products = data.products;
  products.forEach(articleData => {

  // Create the article element

  // <article class="product-card">
  //   <div class="product-image">
  //     <img src="data/smartphones/media/iphone-5s/thumbnail.webp" alt="iPhone 5s, vue de face">
  //     <div class="favorite-button-wrapper hidden">
  //       <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
  //         <i class="fa-regular fa-heart" aria-hidden="true"></i>
  //         <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
  //       </button>
  //     </div>
  //   </div>
  //   <div class="product-info">
  //     <p class="product-brand">Apple</p>
  //     <h3>iPhone 5s</h3>
  //     <p class="product-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>
  //     <div class="product-meta flex align-center space-between">
  //       <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
  //       <span class="product-stock">25 en stock</span>
  //     </div>
  //     <p class="product-price">199,99 €</p>
  //   </div>
  // </article>
  
  const article = document.createElement("article");
  article.classList.add("product-card");

  // Create the product image div
  const productImageDiv = document.createElement("div");
  productImageDiv.classList.add("product-image");

  // Create the img element
  const img = document.createElement("img");
  img.src = articleData.images[0];
  img.alt = `${articleData.title}, vue de face`;

  // Create the favorite button

//   <div class="favorite-button-wrapper hidden">
//   <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
//     <i class="fa-regular fa-heart" aria-hidden="true"></i>
//     <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
//   </button>
// </div>

  const favoriteButtonWrapper = document.createElement("div");
  favoriteButtonWrapper.classList.add("favorite-button-wrapper", "hidden");
  productImageDiv.appendChild(favoriteButtonWrapper);

  const favoriteButton = document.createElement("button");
  favoriteButton.classList.add("favorite-button");
  favoriteButton.type = "button";
  favoriteButton.setAttribute("aria-label", `Ajouter ${articleData.title} aux favoris`);

  // Create the heart icons
  const heartRegular = document.createElement("i");
  heartRegular.classList.add("fa-regular", "fa-heart");
  heartRegular.setAttribute("aria-hidden", "true");

  const heartSolid = document.createElement("i");
  heartSolid.classList.add("fa-solid", "fa-heart", "hidden");
  heartSolid.setAttribute("aria-hidden", "true");

  // Append the heart icons to the favorite button
  favoriteButton.appendChild(heartRegular);
  favoriteButton.appendChild(heartSolid);

  // Append the img and favorite button to the product image div
  productImageDiv.appendChild(img);
  favoriteButtonWrapper.appendChild(favoriteButton);
  productImageDiv.appendChild(favoriteButtonWrapper);

  // Create the product info div
  const productInfoDiv = document.createElement("div");
  productInfoDiv.classList.add("product-info");

  // Create the product brand paragraph
  const productBrand = document.createElement("p");
  productBrand.classList.add("product-brand");
  productBrand.textContent = articleData.brand;

  // Create the product title heading
  const productTitle = document.createElement("h3");
  productTitle.textContent = articleData.title;

  // Create the product description paragraph
  const productDescription = document.createElement("p");
  productDescription.classList.add("product-description");
  productDescription.textContent = articleData.description;

  // Create the product meta div
  const productMetaDiv = document.createElement("div");
  productMetaDiv.classList.add("product-meta", "flex", "align-center", "space-between");

  // Create the product rating span
  const productRating = document.createElement("span");
  productRating.classList.add("product-rating");
  productRating.innerHTML = `<i class="fa-solid fa-star" aria-hidden="true"></i> ${articleData.rating}`;

  // Create the product stock span
  const productStock = document.createElement("span");
  productStock.classList.add("product-stock");
  productStock.textContent = `${articleData.stock} en stock`;

  // Append the rating and stock to the product meta div
  productMetaDiv.appendChild(productRating);
  productMetaDiv.appendChild(productStock);

  // Create the product price paragraph
  const productPrice = document.createElement("p");
  productPrice.classList.add("product-price");
  productPrice.textContent = `${articleData.price} €`;

  // Append all elements to the product info div
  productInfoDiv.appendChild(productBrand);
  productInfoDiv.appendChild(productTitle);
  productInfoDiv.appendChild(productDescription);
  productInfoDiv.appendChild(productMetaDiv);
  productInfoDiv.appendChild(productPrice);

  // Append the image and info divs to the article
  article.appendChild(productImageDiv);
  article.appendChild(productInfoDiv);

  // Append the article to the products container
  const productsContainer = document.getElementById("productsContainer");
  productsContainer.appendChild(article);


});

});