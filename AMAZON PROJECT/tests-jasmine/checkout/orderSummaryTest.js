import renderOrderSummary from '../../scripts/checkout/orderSummary.js'

import {loadFromStorage, cart} from '../../data/cart.js'

describe ('Testing render order summary', () => {

    const productId1 = "8c9c52b5-5a19-4bcb-a5d1-158a74287c53";
    const productId2 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";

    beforeEach(() => {
        document.querySelector('.test-container').innerHTML = 
        `
            <div class = 'order-summary'>
            </div>

            <div class = 'js-payment-summary'>
            </div>
        
        `

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([
                {

                    productId: productId1,
                    quantity: 1,
                    deliveryOptionId: '2'

                },

                {
                    productId: productId2,
                    quantity: 3,
                    deliveryOptionId:'1'
                }
            ]);
        });

        spyOn(localStorage, 'setItem');

        loadFromStorage();
        renderOrderSummary();
    });

    afterEach (() => {
        document.querySelector('.test-container').innerHTML = ``;
    })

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
    })





    it ('Delete button works', () => {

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
            cart.length
        ).toEqual(1);

        expect(
            cart[0].productId
        ).toEqual(productId2);
    })

})