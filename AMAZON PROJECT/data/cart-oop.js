function Cart(localStorageKey){
  const cart = {
    cartItems: undefined,
    
    loadFromStorage(){
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
      
      //If the cart does not exist in local storage yet
      if (!this.cartItems){
          this.cartItems = [{
              productId:"8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
              quantity: 1,
              deliveryOptionId: '2'
          }]
      }
    },
    
    saveToStorage(){
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
    
    addToCart(productId){
      let matchingItem;
      this.cartItems.forEach( (item) => {
        if (productId === item.productId){
          matchingItem = item
        }
      });

      if (matchingItem){
          ++matchingItem.quantity;
      }
      else{
          this.cartItems.push({
          productId: productId,
          quantity: 1,
          deliveryOptionId: '1'
          });
      }

      this.saveToStorage();
    },

    removeFromCart(productId){
        let newCart = [];

        this.cartItems.forEach((item) => {
            if (item.productId !== productId){
                newCart.push(item);
            }
        });

        this.cartItems = newCart;
        this.saveToStorage();
    },

    updateDeliveryOption(productId, deliveryOptionId){
      const product = this.cartItems.find(item => item.productId === productId);
      product.deliveryOptionId = deliveryOptionId;
      this.saveToStorage();
    }
  };

  return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage();
businessCart.loadFromStorage();
cart.addToCart("3ebe75dc-64d2-4137-8860-1f5a963e534b");
console.log(cart);
console.log(businessCart);

