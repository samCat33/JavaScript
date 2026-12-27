import { renderOrders } from "../data/orderFunctions.js";
import { loadProductsFetch } from "../data/products.js";

async function loadPage(){
  try{
    await loadProductsFetch().then(() => {
      renderOrders();
    });
  }
  catch(error){
    console.log("Error occurred loading orders: " + error);
  }
}
loadPage();