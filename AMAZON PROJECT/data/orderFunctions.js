import {formatCurrency} from '../scripts/utils/money.js';
import {getProduct} from './products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

export const orders = JSON.parse(localStorage.getItem('orders')) || [];
let containerHTML = '';

export function addOrder(order){
    orders.unshift(order);
    saveToStorage();
}

function saveToStorage(){
  localStorage.setItem('orders', JSON.stringify(orders));
}

function getOrder(orderId){
  const order = orders.find((o) => {
    if (o.id === orderId){
      return o;
    }}
  );
  return order;
}
export function findProductInOrder(orderId, pId){
  const order = getOrder(orderId);
  const product = order.products.find((p) => {
    if (p.productId === pId){
      return p;
    }}
  ); 

  return product;
}

export function renderOrders(){
  containerHTML = '';
  //console.log(orders);
  orders.forEach((order) => {
    let cartHTML = '';
    let actualProduct;
    const orderDate = dayjs(order.orderTime).format("dddd, MMMM D, YYYY");
    const cart = order.products;
    //console.log(cart);
    cart.forEach((product) => {
      actualProduct = getProduct(product.productId);
      const productDate = dayjs(product.estimatedDeliveryTime).format("ddd, MMM D");
      cartHTML += `
      
        <div class="product-image-container">
          <img src="${actualProduct.image}">
        </div>

        <div class="product-details">
          <div class="product-name">
            ${actualProduct.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${productDate}
          </div>
          <div class="product-quantity">
            Quantity: ${product.quantity}
          </div>
          <a href = "amazon.html" style="text-decoration: none;"> 
            <button class="buy-again-button button-primary">
              <img class="buy-again-icon" src="images/icons/buy-again.png">
              <span class="buy-again-message">Buy it again</span>
            </button>
          </a>
         
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderId=${order.id}&productId=${product.productId}">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      
      `
    });
    
    containerHTML += `
        <div class="order-container">
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${orderDate}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.id}</div>
            </div>
          </div>

          <div class="order-details-grid js-cart-${order.id}">
            ${cartHTML}
          </div>

        </div>
    `;
  });
  console.log(document.body);
  document.querySelector('.orders-grid').innerHTML = containerHTML;
  document.querySelector('.cart-quantity').innerHTML = 0;
};