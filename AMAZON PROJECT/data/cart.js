export let cart = JSON.parse(localStorage.getItem('cart'));

if (!cart){
    cart = [{
        productId:"8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
        quantity: 1,
        deliveryOptionId: '2'
    }]
}


function saveToStorage(){
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId){
  let matchingItem;
  cart.forEach( (item) => {if (productId === item.productId)
    {matchingItem = item}});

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