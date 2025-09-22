let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

if (localStorage.getItem("firstname")) {
    links.remove();
    userInfo.style.display = "flex";
    userD.innerHTML = `Hello, ${localStorage.getItem("firstname")}`;
}

let logOutBtn = document.querySelector("#logout");
logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
        window.location = "index.html";
    }, 1000);
});

let allProducts = document.querySelector(".products");
let cartProduct = document.querySelector(".carts_products .cart-item");
let badge = document.querySelector(".badge");
let shoppingCartIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");
let viewLink = document.querySelector(".view-link");
let products = [
    {   id: 1, 
        title: "Glow Highlighting Body Mist-Gold",
        Category: "Highlighting",
        price: 7.99,
        imageUrl: "images/img3.jpg",
        quantity: 1
    },
    {   id: 2, 
        title: "Wing It Waterproof Liner Duo-Brown",
        Category: "Eyeliner" ,
        price: 4.99,
        imageUrl: "images/img4.jpg",
        quantity: 1
    },
    {   id: 3, 
        title: "Creme Allure Lipstick - Nude",
        Category: "Lipstick",
        price: 5.49,
        imageUrl: "images/img5.jpg",
        quantity: 1
    },
    {   id: 4, 
        title: " SHEGLAM Snitch Highlighter",
        Category: "Highlighting",
        price: 7.99,
        imageUrl: "images/img6.jpg",
        quantity: 1
    },
    {   id: 5, 
        title: "Playing Cupid Cream Blush-Cherish",
        Category: "Blush",
        price: 5.49,
        imageUrl: "images/img7.jpg",
        quantity: 1
    },
    {   id: 6, 
        title: " Blush Stick-Pink Lemonade",
        Category: "Blush",
        price: 5.99,
        imageUrl: "images/img8.jpg",
        quantity: 1
    },
    {   id: 7, 
        title: "Lashlighter Up & Out Mascara",
        Category: "Mascara",
        price: 5.99,
        imageUrl: "images/img9.jpg",
        quantity: 1
    },
    {   id: 8, 
        title: "Matte Allure Mini Liquid Lipstick Set ",
        Category: " Liquid Lipstick",
        price: 8.99,
        imageUrl: "images/img10.jpg",
        quantity: 1
    },
    {   id: 9, 
        title: "Eternal Beauty Liquid Eyeliner-Black",
        Category: "Eyeliner",
        price: 3.99,
        imageUrl: "images/img11.jpg",
        quantity: 1
    },
    {   id: 10, 
        title: "SHEGLAM The Icon Lipstick-XOXO",
        Category: "Lipstick",
        price: 6.99,
        imageUrl: "images/img12.jpg",
        quantity: 1
    },
    {   id: 11, 
        title: "Jelly Wow Hydrating Lip Oil-Pinkies Up",
        Category: "lip gloss",
        price: 5.99,
        imageUrl: "images/img13.jpg",
        quantity: 1
    },
    {   id: 12, 
        title: "Pout Pillow Cushion Lip Gloss-Sweet ",
        Category: "lip gloss",
        price: 5.49,
        imageUrl: "images/img14.jpg",
        quantity: 1
    }
];
let addedItem = JSON.parse(localStorage.getItem("ProductsInCart") || "[]");
let favorites= JSON.parse(localStorage.getItem("Favorites") || "[]" );
function drawItems(list = products) {
    let y = list.map((item)=>{
    let inCart = addedItem.find((p)  => p.id===item.id); 
    let isFav = favorites.find((f) => f.id === item.id);
       return  `
            <div class="card col-3 mx-1 mt-5 px-0" style="width:400px">
                <img class="card-img-top border" src="${item.imageUrl}" alt="Card image">
                <div class="card-body">
                    <h4 class="card-title">${item.title}</h4>
                    <p class="card-text">Price: ${item.price}$</p>
                    <p class="card-text">Category: ${item.Category}</p>

                    <i class="fas fa-heart  pr-3 fav ${isFav ? "text-danger" : "text-dark"}" data-id="${item.id}"></i>
                    <button type="button" class="btn ${inCart ? "btn-danger" : "btn-primary"} cart-btn" data-id="${item.id}">
                        ${inCart ? "Remove from Cart" : "Add to Cart"}
                    </button>
                </div>
            </div>
        `;
    });
    allProducts.innerHTML = y;

    document.querySelectorAll(".cart-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            let id = parseInt(e.currentTarget.getAttribute("data-id"));
            toggleCart(id);
        });
    });


    document.querySelectorAll(".fav").forEach(icon => {
        icon.addEventListener("click", (e) => {
            let id = parseInt(e.currentTarget.getAttribute("data-id"));
            toggleFavorite(id);
        });
    });
}

shoppingCartIcon.addEventListener("click", opencart);

function opencart(){
     if(cartProduct.innerHTML !=""){
         if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"
         }else {
            cartsProducts.style.display="block"
         }
     } 
}




function toggleCart(id) {
    if(!localStorage.getItem("firstname")){
        window.location="login.html"
        return;
    }
    let index = addedItem.findIndex((item) => item.id === id);
    if (index > -1) {
        addedItem.splice(index, 1);
    } else {
        let product = products.find((p) => p.id === id);
        addedItem.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));

    drawItems();
    drawCartItems();
}


function toggleFavorite(id) {
    if(!localStorage.getItem("firstname")){    
        window.location="login.html"
        return;
    }
    let idx = favorites.findIndex((item) => item.id === id);
    if (idx > -1) {
        favorites.splice(idx, 1); 
    } else {
        let product = products.find((p) => p.id === id);
        favorites.push(product);
    }
    localStorage.setItem("Favorites", JSON.stringify(favorites));
    drawItems();
}

////////////////





function drawCartItems() {
    cartProduct.innerHTML = "";
    addedItem.forEach((item, index) => {
        let itemPrice = parseFloat(item.price);
        let itemTotal = itemPrice * (item.quantity || 1); 

        cartProduct.innerHTML += `
            <div class="border">
                <div class="cart-pro my-2 ">
                    <div class="cart-info">
                        <p class="product-title">${item.title}</p>
                        <p class="Product-price">price: ${itemTotal}$</p>
                    </div>
                    <div class="cart-count">
                        <button type="button" class="btn btn-outline-secondary minus"  data-index="${index}">-</button>
                        <span>${item.quantity || 1}</span>
                        <button type="button" class="btn btn-outline-secondary plus"  data-index="${index}">+</button>
                    </div>
                </div>
            </div>
        `;
    });

   let totalQuantity = addedItem.reduce((sum, item) => sum + (item.quantity || 1),0);

    badge.style.display = "block";
    badge.textContent = totalQuantity;

    if (addedItem.length > 0 ) {
        viewLink.classList.remove("d-none");
    } 
    else {
        viewLink.classList.add("d-none");
    }


    document.querySelectorAll(".plus").forEach(btn => {
        btn.addEventListener("click", (e) => {
            let index = parseInt(e.currentTarget.getAttribute("data-index"));
            addedItem[index].quantity++;
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
            drawCartItems();
            drawItems(); 
        });
    });

    document.querySelectorAll(".minus").forEach(btn => {
        btn.addEventListener("click", (e) => {
            let index = parseInt(e.currentTarget.getAttribute("data-index"));
            if (addedItem[index].quantity > 1) {
                addedItem[index].quantity--;
            } else {
                addedItem.splice(index, 1);
            }
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
           drawCartItems();
           drawItems()
        });
    });
}


          


function addToCart(id) {
    let choosenItem = products.find((item) => item.id === id);
    let existingItem = addedItem.find((item) => item.id === choosenItem.id);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1; 
    } else {
        choosenItem.quantity = 1;
        addedItem.push(choosenItem);
    }

    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems(); 
}





let searchInput = document.querySelector("input[type='search']");
let searchSelect = document.querySelector("select.custom-select");
let searchForm = document.querySelector("form");

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  filterProducts();
});


searchInput.addEventListener("input", filterProducts);
searchSelect.addEventListener("change", filterProducts);



function filterProducts() {
  let query = searchInput.value.toLowerCase().trim();
  let searchType = searchSelect.value;

  let filtered = products.filter(item => {
    if (searchType === "Category") {
      return item.Category.toLowerCase().includes(query);
    } else if (searchType === "name"){
      return item.title.toLowerCase().includes(query);
    }
  });

  drawItems(filtered);
}

drawItems();    
 drawCartItems();