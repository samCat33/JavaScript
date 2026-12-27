import { getDeliveryOption} from "../../data/deliveryOptions.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import {addOrder} from '../../data/orderFunctions.js';
import {cart} from '../../data/cart-class.js';

const TAX_PERCENTAGE = 0.1;

function renderPaymentSummary(){
    let totalPriceCents = 0;
    let priceBeforeTaxesCents = 0;
    let priceBeforeShippingAndTaxesCents = 0;
    let totalDeliveryCost = 0;

    cart.cartItems.forEach( (item) => {

        const product = getProduct(item.productId);

        priceBeforeShippingAndTaxesCents += 
            product.priceCents * item.quantity;

        const deliveryOption = getDeliveryOption(item);

        totalDeliveryCost += deliveryOption.priceCents;
      }
    );
    console.log("BEFORE SHIPPING: " + priceBeforeShippingAndTaxesCents);

    priceBeforeTaxesCents = priceBeforeShippingAndTaxesCents
        + totalDeliveryCost;
    
    console.log("BEFORE TAXES: " + priceBeforeTaxesCents);
    
    totalPriceCents = priceBeforeTaxesCents  
        + (priceBeforeTaxesCents * TAX_PERCENTAGE);
    
        console.log("AFTER TAXES: " + totalPriceCents);

    const paymentSummaryHTML = 
        `
        
        <div class="payment-summary-title">
        Order Summary
        </div>

        <div class="payment-summary-row">
        <div>Items (3):</div>
        <div class="payment-summary-money">
        $${formatCurrency(priceBeforeShippingAndTaxesCents)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">
        $${formatCurrency(totalDeliveryCost)}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">
        $${formatCurrency(priceBeforeTaxesCents)}</div>
        </div>

        <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">
        $${formatCurrency(priceBeforeTaxesCents * TAX_PERCENTAGE)}</div>
        </div>

        <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">
        $${formatCurrency(totalPriceCents)}</div>
        </div>

        <button class="place-order-button button-primary
        js-place-order">
        Place your order
        </button>

        `;


    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

    document.querySelector('.js-place-order')
    .addEventListener('click', async () => {
        try{
            const writeResponse = await fetch('https://supersimplebackend.dev/orders', {
                        method: 'POST',
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            cart: cart
                        })
                    });

            const order = await writeResponse.json();
            addOrder(order);
            cart.cartItems.length = 0;
            cart.saveToStorage();
        } catch (error){
            console.log("Unexpected Error. Try again later");
        }
        

        window.location.href = 'orders.html';
    });
}

export default renderPaymentSummary;