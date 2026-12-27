import {Cart} from '../../data/cart-class.js'

describe('test suite: addToCart (object)', () => {
    let cart;
    let id;
    beforeEach(() => {
        id = crypto.randomUUID();
        cart = new Cart(id);
    });

    it('adds an existing product to cart', () => {

        spyOn(localStorage, 'setItem');

        cart.addToCart('8c9c52b5-5a19-4bcb-a5d1-158a74287c53', 1);

        expect(cart.cartItems.length).toEqual(2);

        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith(id, JSON.stringify(cart.cartItems));
        expect(cart.cartItems[0].productId).toEqual('8c9c52b5-5a19-4bcb-a5d1-158a74287c53');
        expect(cart.cartItems[0].quantity).toEqual(2);

    });

    it ('adds a new product to the cart', () => {
        
        spyOn(localStorage, 'setItem');

        cart.addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e', 1);

        expect(cart.cartItems.length).toEqual(3);

        //This shows how many times this function
        //has been called
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith(id, JSON.stringify(cart.cartItems));
        expect(cart.cartItems[2].productId).toEqual('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
        expect(cart.cartItems[2].quantity).toEqual(1);
    });
});