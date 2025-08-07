const product = JSON.parse(localStorage.getItem("productDetail"));
const container = document.getElementById("product-detail");

if (product) {
  const banner = document.createElement("div");
  banner.className = "product-banner";
  const video = document.createElement("video");
  video.src = product.image;
  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.className = "product-video";
  banner.appendChild(video);

  
  const bannerText = document.createElement("div");
  bannerText.className = "banner-text";
  bannerText.innerHTML = `<h2>${product.name}</h2><p>${product.type}</p>`;
  banner.appendChild(bannerText);

  container.appendChild(banner);

  const intro = document.createElement("div");
  intro.className = "product-intro";
  intro.innerHTML = `
    <p class="intro-label">I N T R O D U C T I O N</p>
    <h2 class="intro-title">${product.name}</h2>
    <p class="intro-type">${product.movement}</p>
  `;
  container.appendChild(intro);

  const wrapper = document.createElement("div");
  wrapper.className = "product-wrapper";

  
  const left = document.createElement("div");
  left.className = "product-left";
  const descP = document.createElement("p");
  descP.textContent = product.description ;
  left.appendChild(descP);

  const right = document.createElement("div");
  right.className = "product-right";
  const specs = [
    { label: "WATCH", value: product.movement },
    { label: "DIAL", value: product.dial },
    { label: "CASE", value: product.case },
    { label: "GEMSETTING", value: product.gemsetting },
    { label: "STRAP", value: product.strap }
  ];
  specs.forEach(spec => {
    const label = document.createElement("p");
    label.className = "spec-label";
    label.textContent = spec.label;
    const value = document.createElement("p");
    value.className = "spec-value";
    value.textContent = spec.value || "N/A";
    right.appendChild(label);
    right.appendChild(value);
  });

  wrapper.appendChild(left);
  wrapper.appendChild(right);
 
  container.appendChild(wrapper);

  const hrTop = document.createElement("hr");

   const priceAndFav = document.createElement("div");
priceAndFav.className = "price-and-fav";

const priceDiv = document.createElement("div");
priceDiv.className = "product-price";
const formattedPrice = product.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'");

priceDiv.innerHTML = `
  <p><strong>Price :</strong> ${formattedPrice} VND <span class="asterisk">*</span></p>
  <p class="price-note">
    <span class="asterisk">*</span> Suggested retail price, taxes included. Prices may be subject to alteration at any time and do not constitute a contract.
  </p>
  <img src="${product.image1}" style="max-width: 200px; height: auto;" alt="Product Image">
`;

const favoritesButton = document.createElement("button");
favoritesButton.className = "favorites-button";
favoritesButton.innerHTML = `
  <span class="cart-icon">❤</span>
  <div class="divider"></div>
  <span>ADD TO MY FAVORITES</span>
`;
favoritesButton.addEventListener("click", () => {
  addToWishlist(product);
});

priceAndFav.appendChild(priceDiv);
priceAndFav.appendChild(favoritesButton);

container.appendChild(hrTop);
container.appendChild(priceAndFav);

  function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.find(item => item.id === product.id)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert("ADDED TO THE WISHLIST");
  } else {
    alert("THIS PORDUCT HAD IN THE WISHLIST");
  }
}
}

