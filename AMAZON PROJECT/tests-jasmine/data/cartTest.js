import {addToCart, cart, loadFromStorage} from '../../data/cart.js'

describe('test suite: addToCart', () => {
    it('adds an existing product to cart', () => {
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{

                productId:"8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
                quantity: 1,
                deliveryOptionId: '2'

            }]);
        });

        spyOn(localStorage, 'setItem');

        loadFromStorage();

        addToCart('8c9c52b5-5a19-4bcb-a5d1-158a74287c53');

        expect(cart.length).toEqual(1);

        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(cart));
        expect(cart[0].productId).toEqual('8c9c52b5-5a19-4bcb-a5d1-158a74287c53');
        expect(cart[0].quantity).toEqual(2);

    });

    it ('adds a new product to the cart', () => {
        
        //This will create a mock function for
        //localStorage.getItem() to make it 
        //always return empty for the sake of
        //testing addToCart when we add a new
        //item
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });

        //We also need to mock localStorage.setItem()
        //since addToCart() calls it and we don't 
        //want it to modify our actual cart, which
        //it would do if setItem() was not also mocked
        spyOn(localStorage, 'setItem');

        //Since we already loaded the cart,
        //we need to reload the cart after mocking
        //the localStorage.getItem() function so
        //that cart is refreshed to be empty
        loadFromStorage();

        console.log(localStorage.getItem('cart'));

        addToCart('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');

        expect(cart.length).toEqual(1);

        //This shows how many times this function
        //has been called
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(cart));
        expect(cart[0].productId).toEqual('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
        expect(cart[0].quantity).toEqual(1);
    });
});