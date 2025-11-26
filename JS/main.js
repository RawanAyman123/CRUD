var ProductName = document.getElementById('ProductName');
var productprice = document.getElementById('productprice');
var ProductCategory = document.getElementById('ProductCategory');
var ProductDesc = document.getElementById('ProductDesc');
var ProductImage = document.getElementById('ProductImage');

if (localStorage.getItem('products') == null) {
    productContainer = [];
}
else{
    productContainer = JSON.parse(localStorage.getItem('products'));
    displayProduct();
}

var productContainer = [];
function reset() {
    ProductName.value = null;
    productprice.value = null;
    ProductCategory.value = null;
    ProductDesc.value = null;
    ProductImage.value = null;
}
function addprod() {
    var product ={
        code: ProductName.value,
        price: productprice.value,
        category: ProductCategory.value,
        descreption: ProductDesc.value,
        image: 'ProductImage.value',
    }
    productContainer.push(product);
    reset();
    displayProduct();
    localStorage.setItem('products' , JSON.stringify(productContainer));
}

function displayProduct(){
    var cartona ='';
    for (var i=0; i < productContainer.length; i++) {
        cartona +=`
        <div class="col-md-2 col-sm-6 card pt-3 pb-3 m-3">
                <div class="product ">
                    <img src="./landscape_photography_tips_featured_image.webp" class="w-100 rounded" alt="tree photo">
                    <h2 class="h3 mt-3">${productContainer[i].code}</h2>
                    <p class="text-secondary mb-2 ">${productContainer[i].descreption}</p>
                    <h3 class="h6"><span class="fw-bolder">Price :</span>${productContainer[i].price}</h3>
                    <h3 class="h6"><span class="fw-bolder">Category :</span>${productContainer[i].category}</h3>
                </div>
        </div>
        `
    }
    document.getElementById('rowdata').innerHTML=cartona;
}