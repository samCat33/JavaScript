export let cart;

loadFromStorage();

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart'));
  
  //If the cart does not exist in local storage yet
  if (!cart){
    cart = [{
        productId:"8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
        quantity: 1,
        deliveryOptionId: '2'
    }]
}
}



function saveToStorage(){
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId){
  let matchingItem;
  cart.forEach( (item) => {
    if (productId === item.productId){
      matchingItem = item
    }
  });

  if (matchingItem){
    ++matchingItem.quantity;
  }
  else{
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

export function removeFromCart(productId){
    let newCart = [];

    cart.forEach((item) => {
        if (item.productId !== productId){
            newCart.push(item);
        }
    });

    cart = newCart;
    saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId){
  const product = cart.find(item => item.productId === productId);
  product.deliveryOptionId = deliveryOptionId;
  console.log(product.deliveryOptionId);

  saveToStorage();
}

export function loadBackendPracticeCart(foo){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log("Loading cart");
    foo();
  });

  xhr.open('GET', "https://supersimplebackend.dev/products");
  xhr.send();
}
