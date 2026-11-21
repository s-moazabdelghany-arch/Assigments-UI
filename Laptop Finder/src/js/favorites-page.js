import { getLaptops } from "./api.js";
import { getFavorites, clearFavorites } from "./storage.js";
import { renderHeader, renderFooter, renderSkeleton, renderLaptopCards, showError, formatPrice } from "./ui.js";
renderHeader("favorites"); renderFooter();
const grid=document.querySelector("#favorites-grid"); const summary=document.querySelector("#favorites-summary");
renderSkeleton(grid,3);
try {
 const laptops=await getLaptops();
 const update=()=>{
  const saved=laptops.filter(l=>getFavorites().includes(l.id));
  const total=saved.reduce((sum,l)=>sum+l.price,0);
  const average=saved.length?total/saved.length:0;
  summary.innerHTML=`<div class="surface"><p class="muted text-sm">Saved laptops</p><p class="mt-1 text-2xl font-black">${saved.length}</p></div><div class="surface"><p class="muted text-sm">Total price</p><p class="mt-1 text-2xl font-black">${formatPrice(total)}</p></div><div class="surface"><p class="muted text-sm">Average price</p><p class="mt-1 text-2xl font-black">${formatPrice(average)}</p></div>`;
  renderLaptopCards(saved,grid);
  document.querySelector("#clear-favorites").disabled=saved.length===0;
 };
 document.querySelector("#clear-favorites").addEventListener("click",()=>{clearFavorites();update();});
 document.addEventListener("favoritesChanged",update);
 update();
} catch(error){showError(grid,error.message);}
