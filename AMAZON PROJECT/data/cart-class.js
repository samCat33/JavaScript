export class Cart{
  cartItems;  //This is a public property
  #localStorageKey; //This is a private property

  constructor(storageKey = "default") {
    this.#localStorageKey = storageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage(){ //Private method
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
    console.log(this.#localStorageKey + " items: " + this.cartItems);
    
    //If the cart does not exist in local storage yet
    if (!this.cartItems){
      console.log("Creating new items for " + this.#localStorageKey + "!");
      this.cartItems = [{
          productId:"8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
          quantity: 1,
          deliveryOptionId: '2'
        },
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 3,
          deliveryOptionId: '1'
      }]
    }
    
    console.log(this.#localStorageKey + " " + this.cartItems.length);
  }
  saveToStorage(){
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  getLocalStorageKey(){
    return this.#localStorageKey;
  }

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
  }

  removeFromCart(productId){
    let newCart = [];

    this.cartItems.forEach((item) => {
      if (item.productId !== productId){
        newCart.push(item);
      }
    });

    this.cartItems = newCart;
    this.saveToStorage();
  }

  updateDeliveryOption(productId, deliveryOptionId){
    const product = this.cartItems.find(item => item.productId === productId);
    product.deliveryOptionId = deliveryOptionId;
    this.saveToStorage();
  }
}


export const cart = new Cart('cart-class');
