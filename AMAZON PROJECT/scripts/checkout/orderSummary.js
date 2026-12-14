import {cart, removeFromCart, updateDeliveryOption} from '../../data/cart.js'
import {deliveryOptions, getDeliveryOption}  from '../../data/deliveryOptions.js'
import {getProduct} from '../../data/products.js'
import {formatCurrency} from '../utils/money.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import renderPaymentSummary from './paymentSummary.js'


const now = dayjs();
const formatString = "dddd, MMMM DD YYYY"

function renderOrderSummary(){
  let checkoutProductsHTML = '';

  cart.forEach((cartItem) => {
      const productId = cartItem.productId;
      const deliveryOption = getDeliveryOption(cartItem);

      const deliveryDate = now.add(deliveryOption.timeInDays, 'day')
      .format(formatString);

      let product;
      
      product = getProduct(productId);

      checkoutProductsHTML += 

      `
      <div class="cart-item-container js-cart-item-product-${product.id}">
              <div class="delivery-date">
                Delivery date: ${deliveryDate}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${product.image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${product.name}
                  </div>
                  <div class="product-price">
                    $${formatCurrency(product.priceCents)}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                      Update
                    </span>
                    <span class="delete-quantity-link link-primary"
                    data-id= "${product.id}">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  ${generateDeliveryOptionsHTML(product, cartItem)}
                </div>
              </div>
            </div>
      `;

  })

  function generateDeliveryOptionsHTML(product, cartItem){
    let htmlText = '';

    deliveryOptions.forEach( (deliveryOption) =>{
    
    const dateString = now.add(deliveryOption.timeInDays, 'day')
    .format(formatString);

    const price = (deliveryOption.priceCents === 0) ? 'FREE ' :
      `$${formatCurrency(deliveryOption.priceCents)} - `;

    const isChecked = (deliveryOption.deliveryOptionId 
      === cartItem.deliveryOptionId);

    htmlText +=   
    `
      <div class="delivery-option js-delivery-option"
      data-product-id = ${product.id} 
      data-delivery-option-id = ${deliveryOption.deliveryOptionId}>
        <input type="radio"
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${product.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${price}Shipping
          </div>
        </div>
      </div>

    `
    })


    return htmlText;
  }

  document.querySelector('.order-summary').innerHTML = checkoutProductsHTML;

  document.querySelectorAll('.delete-quantity-link').forEach(
      (link) => {
          link.addEventListener('click', () => {
              const id = link.dataset.id;
              const container = document.querySelector(`.js-cart-item-product-${id}`);
              
              removeFromCart(id); 
              container.remove();
              renderPaymentSummary();
        });
      }
  );

  document.querySelectorAll('.js-delivery-option').forEach(
    (element) =>
    {

      element.addEventListener('click', () =>{
          const {productId, deliveryOptionId} = element.dataset;
          updateDeliveryOption(productId, deliveryOptionId);
          renderOrderSummary();
          renderPaymentSummary();
      });
    });
}

export default renderOrderSummary;