export function getBestValue(laptops, key, direction = "max") {
  const values = laptops.map(laptop => Number(laptop[key]));
  return direction === "min" ? Math.min(...values) : Math.max(...values);
}
export function renderComparison(laptops, container) {
  if (laptops.length < 2) {
    container.innerHTML = `<div class="surface text-center"><h2 class="text-xl font-bold">Choose at least two favorites</h2><p class="muted mt-2">Add laptops to Favorites, then select 2–4 to compare.</p><a class="btn-action mt-5" href="favorites.html">Go to favorites</a></div>`;
    return;
  }
  const rows = [
    ["Price","price","min",v=>`$${Number(v).toLocaleString()}`],
    ["Category","category",null,v=>v],
    ["Processor","cpu",null,v=>v],
    ["RAM","ramGB","max",v=>`${v} GB`],
    ["Storage","storageGB","max",v=>`${v} GB`],
    ["Battery life","batteryHours","max",v=>`${v} hours`],
    ["Weight","weightKg","min",v=>`${v} kg`],
    ["Screen","screenInches",null,v=>`${v}"`]
  ];
  container.innerHTML = `<div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table class="min-w-[720px] w-full text-left text-sm"><thead><tr><th class="p-4">Specification</th>${laptops.map(l=>`<th class="min-w-48 p-4"><img src="${l.image}" alt="" class="mb-3 h-24 w-full rounded-lg object-cover"><span class="font-bold">${l.name}</span><button class="remove-compare mt-2 block text-xs text-red-500" data-id="${l.id}">Remove</button></th>`).join("")}</tr></thead><tbody>${rows.map(([label,key,direction,format])=>{const best=direction?getBestValue(laptops,key,direction):null;return `<tr class="border-t"><th class="bg-slate-50 p-4 font-semibold">${label}</th>${laptops.map(l=>`<td class="p-4 ${direction && Number(l[key])===best?'bg-green-100 font-bold text-green-900':''}">${format(l[key])}${direction && Number(l[key])===best?' ★':''}</td>`).join("")}</tr>`}).join("")}</tbody></table></div><p class="muted mt-3 text-sm">★ Best value in this row (where a best-value rule applies).</p>`;
  container.querySelectorAll(".remove-compare").forEach(btn=>btn.addEventListener("click",()=>document.dispatchEvent(new CustomEvent("removeCompare",{detail:Number(btn.dataset.id)}))));
}
