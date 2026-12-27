import {Cart} from '../../data/cart-class.js'
import {renderOrderSummary} from '../../scripts/checkout/orderSummary.js'
import {loadProducts, loadProductsFetch} from '../../data/products.js';

describe ('test suite: Testing render order summary', () => {

    //Before all the test start, we need to load the products first
    //done is provided as a parameter and is run by loadProducts()
    //as a callback when all the products have finished loading.

    //done() is a Jasmine built-in function that can be used
    //to stall code below the code using it until the code using
    //it is completed
    beforeAll((done) => {
        loadProductsFetch().then(() => {
            done();
        })
    })

    const productId1 = "8c9c52b5-5a19-4bcb-a5d1-158a74287c53";
    const productId2 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
    let cart;
    beforeEach(() => {
        const id = crypto.randomUUID();
        cart = new Cart(id);

        document.querySelector('.test-container').innerHTML = 
        `
            <div class = 'order-summary'>
            </div>

            <div class = 'js-payment-summary'>
            </div>
        
        `

        renderOrderSummary(cart);
    });

    afterEach (() => {
        document.querySelector('.test-container').innerHTML = ``;
    });

    it('Display the cart', () => {
        
        expect(
            document.querySelectorAll('.js-cart-item-container').length
        ).toEqual(2)
       
        expect(
            document.querySelector(`.js-product-quantity-${productId1}`).innerText
        ).toContain('Quantity: 1');
        
        expect(
            document.querySelector(`.js-product-quantity-${productId2}`).innerText
        ).toContain('Quantity: 3');
    });

    it ('Delete button works', () => {
        console.log(cart);
        document.querySelector(`.js-delete-link-${productId1}`).click();
        expect(
            document.querySelectorAll('.js-cart-item-container').length
        ).toEqual(1)
        expect(
            document.querySelector(`.js-cart-item-product-${productId1}`)
        ).toEqual(null);
        expect(
            document.querySelector(`.js-cart-item-product-${productId2}`)
        ).not.toEqual(null);

        expect(
            cart.cartItems.length
        ).toEqual(1);

        expect(
            cart.cartItems[0].productId
        ).toEqual(productId2);
    });

});