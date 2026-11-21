import { getLaptops } from "./api.js";
import { renderHeader, renderFooter, showError, formatPrice } from "./ui.js";
import { toggleFavorite, getFavorites } from "./storage.js";
renderHeader(); renderFooter();
const container=document.querySelector("#details-content");
try {
  const laptops=await getLaptops();
  const id=Number(new URLSearchParams(window.location.search).get("id"));
  const laptop=laptops.find(item=>item.id===id);
  if(!laptop){showError(container,"We couldn't find that laptop. Please return to the catalogue.");}
  else {
    const specs=[["Brand",laptop.brand],["Category",laptop.category],["Price",formatPrice(laptop.price)],["Processor",laptop.cpu],["RAM",`${laptop.ramGB} GB`],["Storage",`${laptop.storageGB} GB`],["Battery life",`${laptop.batteryHours} hours`],["Weight",`${laptop.weightKg} kg`],["Screen size",`${laptop.screenInches} inches`],["Product ID",laptop.id]];
    const saved=getFavorites().includes(id);
    container.innerHTML=`<div class="grid gap-8 lg:grid-cols-2"><img src="${laptop.image}" alt="${laptop.name}" class="h-80 w-full rounded-3xl object-cover"><div><p class="font-bold uppercase tracking-widest text-orange-500">${laptop.brand} · ${laptop.category}</p><h1 class="mt-2 text-4xl font-black">${laptop.name}</h1><p class="mt-4 text-3xl font-black">${formatPrice(laptop.price)}</p><p class="muted mt-5 leading-7">${laptop.description}</p><div class="mt-6 flex flex-wrap gap-3"><button id="favorite-detail" class="btn-action">${saved?"♥ Saved to favorites":"♡ Add to favorites"}</button><button id="compare-detail" class="rounded-xl border px-4 py-2.5 font-semibold">Add to comparison</button></div></div></div><section class="surface mt-10"><h2 class="text-2xl font-black">Full specifications</h2><div class="mt-5 divide-y">${specs.map(([key,value])=>`<div class="flex flex-wrap justify-between gap-2 py-3"><span class="muted font-medium">${key}</span><span class="font-semibold">${value}</span></div>`).join("")}</div></section>`;
    document.querySelector("#favorite-detail").addEventListener("click",e=>{toggleFavorite(id);const active=getFavorites().includes(id);e.currentTarget.textContent=active?"♥ Saved to favorites":"♡ Add to favorites";});\n    document.querySelector("#compare-detail").addEventListener("click",()=>{if(!getFavorites().includes(id)) toggleFavorite(id); window.location.href="compare.html";});
  }
} catch(error){showError(container,error.message);}
