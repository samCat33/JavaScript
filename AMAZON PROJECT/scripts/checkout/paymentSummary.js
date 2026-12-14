import {cart} from "../../data/cart.js"
import { getDeliveryOption} from "../../data/deliveryOptions.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";


const TAX_PERCENTAGE = 0.1;

function renderPaymentSummary(){
    let totalPriceCents = 0;
    let priceBeforeTaxesCents = 0;
    let priceBeforeShippingAndTaxesCents = 0;
    let totalDeliveryCost = 0;

    cart.forEach( (item) => {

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

        <button class="place-order-button button-primary">
        Place your order
        </button>

        `;


    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
}

export default renderPaymentSummary;