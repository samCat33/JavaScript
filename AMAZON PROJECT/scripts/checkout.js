import renderOrderSummary from "./checkout/orderSummary.js";
import renderPaymentSummary from "./checkout/paymentSummary.js";
import {cart} from "../data/cart-class.js";
import {loadProducts, loadProductsFetch} from "../data/products.js";
import {loadBackendPracticeCart} from '../data/cart.js';


//This Promise runs at the same time as code
//below it, but on a separate thread.
//.then() tells the code what to do once
//resolve() is finished on the Promise's thread
/*
new Promise((resolve) => {
  console.log("start promise");
  loadProducts(() => {
    console.log("finished loading");
    resolve('test value 1');
  })

}).then((value) => {
  console.log(value);
  return new Promise ((resolve) => {
    loadBackendPracticeCart(() => {
      resolve('test value 2');
    });
  });

}).then((value) => {
  console.log(value);
  renderOrderSummary(cart);
  renderPaymentSummary(cart);
});
*/

//This allows multiple promises to run
//at the same time
/*
Promise.all([
  //Check Products.js, this function returns
  //a promise that can be added to the array
  loadProductsFetch(),
  new Promise ((resolve) => {
    loadBackendPracticeCart(() => {
      resolve('test value 2');
    });
  })
]).then((values) => {
  console.log(values);
  renderOrderSummary(cart);
  renderPaymentSummary(cart);
});
*/

//This is an even better way to handle
//asynchronous code. This makes the function
//return a promise
async function loadPage(){

  try{
    await loadProductsFetch();

    const value = await new Promise((resolve, reject) => {
      loadBackendPracticeCart(() => {
        //reject('error3');
        resolve('value3');
      });
    });

    console.log(value);
    renderOrderSummary();
    renderPaymentSummary();
  }
  catch(error){
    console.log("Unexpected error caught in loadPage(). Try again later.\n" + error);
  }
}
loadPage();