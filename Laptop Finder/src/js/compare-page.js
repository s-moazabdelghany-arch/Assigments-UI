import { getLaptops } from "./api.js";
import { getFavorites } from "./storage.js";
import { renderHeader, renderFooter, showError } from "./ui.js";
import { renderComparison } from "./compare.js";
renderHeader("compare"); renderFooter();
const container=document.querySelector("#comparison-content"); const picker=document.querySelector("#compare-picker"); const message=document.querySelector("#compare-message");
try {
 const laptops=await getLaptops();
 let selected=getFavorites().slice(0,4);
 const render=()=>{
  const favorites=laptops.filter(l=>getFavorites().includes(l.id));
  picker.innerHTML=favorites.map(l=>`<label class="flex items-center gap-2 rounded-xl border p-3"><input type="checkbox" value="${l.id}" ${selected.includes(l.id)?"checked":""}><span>${l.name}</span></label>`).join("")||`<p class="muted">No favorites yet. Add laptops first.</p>`;
  picker.querySelectorAll("input").forEach(input=>input.addEventListener("change",()=>{
   const id=Number(input.value);
   if(input.checked&&selected.length>=4){input.checked=false;message.textContent="You can compare a maximum of four laptops.";return;}
   selected=input.checked?[...selected,id]:selected.filter(item=>item!==id);
   message.textContent=selected.length<2?"Select at least two laptops to compare.":"";
   renderComparison(laptops.filter(l=>selected.includes(l.id)),container);
  }));
  renderComparison(laptops.filter(l=>selected.includes(l.id)),container);
 };
 document.addEventListener("removeCompare",e=>{selected=selected.filter(id=>id!==e.detail);render();});
 render();
} catch(error){showError(container,error.message);}
