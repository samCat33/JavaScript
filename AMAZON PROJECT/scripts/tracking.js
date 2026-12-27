import { getProduct, loadProductsFetch } from "../data/products.js";
import { findProductInOrder } from "../data/orderFunctions.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'


async function renderTracking(){
  await loadProductsFetch();
  let trackingHTML = '';
  const urlObject = new URL(window.location.href);
  const orderId = urlObject.searchParams.get('orderId');
  const productId = urlObject.searchParams.get('productId');
  const cartProduct = findProductInOrder(orderId, productId);
  const product = getProduct(productId); 
  const date = dayjs(cartProduct.estimatedDeliveryTime).format("ddd, MMM D");
  
  trackingHTML += 
        `<a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on: ${date}

        <div class="product-info">
          ${product.name}
        </div>

        <div class="product-info">
          Quantity: ${cartProduct.quantity}
        </div>

        <img class="product-image" src="${product.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
        </div>`

  document.querySelector('.order-tracking').innerHTML = trackingHTML;
}

renderTracking();