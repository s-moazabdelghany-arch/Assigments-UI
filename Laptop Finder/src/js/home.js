import { getLaptops } from "./api.js";
import { getFavorites } from "./storage.js";
import { renderHeader, renderFooter, showError, formatPrice } from "./ui.js";
renderHeader("home"); renderFooter();
const stats = document.querySelector("#home-stats");
try {
  const laptops = await getLaptops();
  const lowest = laptops.reduce((min, item) => item.price < min ? item.price : min, laptops[0].price);
  stats.innerHTML = [[laptops.length,"Laptops listed"],[formatPrice(lowest),"Starting from"],[getFavorites().length,"Saved favorites"]].map(([value,label])=>`<div class="surface"><p class="text-3xl font-black text-orange-500">${value}</p><p class="muted mt-1">${label}</p></div>`).join("");
} catch(error) { showError(stats,error.message); }
