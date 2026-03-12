const cardContainer = document.getElementById("cardContainer")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")

const Base_URL = "https://amazon-backend-gana-api.vercel.app"
const API_URL = `${Base_URL}/api/products`

let page =1
let limit = 8
let products = []

let xhr = new XMLHttpRequest()

xhr.open("GET", API_URL, true)
xhr.send()

xhr.onload = function () {

if (xhr.status >= 200 && xhr.status < 300) {

products = JSON.parse(xhr.responseText)

displayProducts()

}

}

function displayProducts(){

let start = (page - 1) * limit
let end = start + limit

let paginated = products.slice(start,end)

let result = ""

paginated.forEach(product => {
let price = product.buybox_prices.final_price
let mrp = (price + price * 0.18).toFixed(1)   // 25% higher price

result += `
<div class="product-card h-100">

<div class="image-box">
<span class="discount">21% OFF</span>
<img src="${product.images[0]}" class="product-img"/>
</div>

<h3 class="title">${product.title}</h3>


<div class="rating">⭐ ${product.rating || 4.3}</div>
<div class="price">
<span class="new-price">₹ ${price}</span>
<span class="old-price">₹ ${mrp}</span>

</div>

<div class="stock">Only 2 left in stock - order soon.</div>

<div class="actions">
<button> <i class="fa-sharp fa-solid fa-eye"></i></button>
<button> <i class="fa-regular fa-heart"></i></button>
<button> <i class="fa-solid fa-cart-flatbed"></i></button>
</div>

</div>

`

})

cardContainer.innerHTML = result

}

nextBtn.onclick = function(){

if(page * limit < products.length){
page++
displayProducts()
}

}

prevBtn.onclick = function(){

if(page > 1){
page--
displayProducts()
}

}

document.addEventListener("click", function(e){

if(e.target.closest(".actions button")){
let btn = e.target.closest("button")
btn.classList.toggle("active")
}

})