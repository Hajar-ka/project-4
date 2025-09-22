if (localStorage.getItem("firstname")){
    userInfo.style.display ="flex"
    userD.innerHTML = `Hello, ${localStorage.getItem("firstname")}`;
} else {
    window.location = "login.html"
}


let cartPageProduct = document.querySelector("#cart-products");
let favPageContainer = document.querySelector(".fav-page-container");

let totalPagePrice = document.querySelector(".cart-page-total")




function drawCartPage(){
    cartPageProduct.innerHTML = "";
    let addedItem = JSON.parse(localStorage.getItem("ProductsInCart") || "[]");
    let favorites= JSON.parse(localStorage.getItem("Favorites") || "[]" );
    let badge = document.querySelector(".badge");
    if (addedItem.length === 0){
        cartPageProduct.innerHTML= "<P>Your cart is empty</p>";
        badge.style.display="none";
        return;
    }
    let totalQuantity = 0;
    let totalPrice = 0;


    addedItem.forEach((item, index) => {
        let quantity = item.quantity || 1;
        let itemTotal = item.price * quantity;

        totalQuantity += quantity;
        totalPrice += itemTotal;

        cartPageProduct.innerHTML +=`<div class="col-5 ">
              <div class="cart-page-item row border justify-content-center">
                <img src="${item.imageUrl}" 
                     class="cart-page-img col-5 my-auto" 
                     width="100" height="220">
                <div class="cart-page-details col-7 my-auto">
                  <h5>${item.title}</h5>
                  <p>Category: ${item.Category}</p>
                  <p>Price: $${itemTotal}</p>
                  <button class="btn btn-outline-secondary plus" data-index="${index}">+</button>
                  <span>${item.quantity}</span>
                  <button class="btn btn-outline-secondary minus" data-index="${index}">-</button>
                  <button class="btn btn-danger cart-page-remove ml-2" data-index="${index}">Remove from Cart</button>
                </div>
              </div>
            </div>
          `;
    });

    badge.style.display = "block";
    badge.textContent = totalQuantity;

    
    if(addedItem.length === 0){
      totalPagePrice.innerHTML =`<h4 class= "mt-3"> Total Price: 0$</h4>`;
    } else {
        totalPagePrice.innerHTML =`<h4 class= "mt-3"> Total Price: ${totalPrice}$</h4>`;
      }



     document.querySelectorAll(".plus").forEach(btn => {
      btn.addEventListener("click", e => {
        let index = parseInt(e.currentTarget.getAttribute("data-index"));
        addedItem[index].quantity++;
        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        drawCartPage();
      });
    });

    document.querySelectorAll(".minus").forEach(btn => {
      btn.addEventListener("click", e => {
        let index = parseInt(e.currentTarget.getAttribute("data-index"));
        if (addedItem[index].quantity > 1) {
          addedItem[index].quantity--;
        } else {
          addedItem.splice(index, 1);
        }
        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        drawCartPage();
      });
    });


    document.querySelectorAll(".cart-page-remove").forEach(btn => {
      btn.addEventListener("click", e => {
        let index = parseInt(e.currentTarget.getAttribute("data-index"));
        addedItem.splice(index, 1);
         localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        drawCartPage();
        });
    });
}

drawCartPage();




 function drawFavItems() {
    favPageContainer.innerHTML = "";
    let addedItem = JSON.parse(localStorage.getItem("ProductsInCart") || "[]");
    let favorites= JSON.parse(localStorage.getItem("Favorites") || "[]" );
    if (favorites.length === 0) {
        favPageContainer.innerHTML = "<p class='emtpy'>No favourite items yet</p>";
        return;
    }
        favorites.forEach((item , index) => {
        favPageContainer.innerHTML += `
            <div class="fav-page-item">
            <img src="${item.imageUrl}" alt="${item.title}" width="260" height="290">
            <h6>${item.title}</h6>
            <p>Category: ${item.Category}</p>
            <i class="fas fa-heart fav-page-remove p-2" data-index="${index}"></i>
            </div>
        `;
        });
        document.querySelectorAll(".fav-page-remove").forEach(btn => {
             btn.addEventListener("click", (e) => {
            let index = parseInt(e.currentTarget.getAttribute("data-index"));
            favorites.splice(index , 1);
            localStorage.setItem("Favorites" , JSON.stringify(favorites)); 
            drawFavItems();
        });
        });
    }
drawCartPage();
drawFavItems();
 
