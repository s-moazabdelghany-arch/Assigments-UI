import { getLaptops } from "./api.js";
import { renderHeader, renderFooter, renderSkeleton, renderLaptopCards, showError } from "./ui.js";
renderHeader("laptops"); renderFooter();
const grid=document.querySelector("#laptop-grid"); const count=document.querySelector("#result-count");
renderSkeleton(grid,6);
let allLaptops=[];
try {
  allLaptops=await getLaptops();
  const categories=[...new Set(allLaptops.map(l=>l.category))];
  document.querySelector("#category-filter").innerHTML += categories.map(c=>`<option value="${c}">${c}</option>`).join("");
  const update=()=>{
    const term=document.querySelector("#search").value.toLowerCase().trim();
    const category=document.querySelector("#category-filter").value;
    const maxPrice=Number(document.querySelector("#max-price").value)||Infinity;
    const minRam=Number(document.querySelector("#min-ram").value)||0;
    const sort=document.querySelector("#sort").value;
    let results=allLaptops.filter(l=>(l.name.toLowerCase().includes(term)||l.brand.toLowerCase().includes(term))&&(!category||l.category===category)&&l.price<=maxPrice&&l.ramGB>=minRam);
    if(sort){const [key,direction]=sort.split("-");results=[...results].sort((a,b)=>direction==="asc"?a[key]-b[key]:b[key]-a[key]);}
    count.textContent=`${results.length} laptop${results.length===1?"":"s"} found`;
    renderLaptopCards(results,grid);
  };
  ["search","category-filter","max-price","min-ram","sort"].forEach(id=>document.querySelector(`#${id}`).addEventListener(id==="search"?"input":"change",update));
  update();
} catch(error){showError(grid,error.message);}
