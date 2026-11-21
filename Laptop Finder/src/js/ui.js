import { getFavorites, toggleFavorite, getTheme, saveTheme } from "./storage.js";

export const formatPrice = (price) => `$${Number(price).toLocaleString("en-US")}`;

export function showError(container, message) {
  container.innerHTML = `<div class="surface col-span-full text-center"><p class="font-semibold text-red-500">${message}</p></div>`;
}

export function renderSkeleton(container, count = 6) {
  container.innerHTML = Array.from({ length: count }, () => `
    <div class="laptop-card animate-pulse p-4">
      <div class="h-40 rounded-xl bg-slate-200"></div><div class="mt-4 h-5 w-2/3 rounded bg-slate-200"></div>
      <div class="mt-3 h-4 w-1/2 rounded bg-slate-200"></div><div class="mt-5 h-9 rounded bg-slate-200"></div>
    </div>`).join("");
}

export function renderHeader(activePage = "") {
  const links = [["Home","index.html","home"],["Laptops","laptops.html","laptops"],["Favorites","favorites.html","favorites"],["Compare","compare.html","compare"]];
  document.querySelector("#site-header").innerHTML = `
    <header class="border-b border-slate-200 bg-white/90 backdrop-blur body-theme-header">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <a href="index.html" class="text-lg font-black tracking-tight">⌁ Laptop<span class="text-orange-500">Finder</span></a>
        <button id="menu-toggle" class="rounded-lg border px-3 py-2 md:hidden" aria-label="Toggle navigation">☰</button>
        <nav id="main-nav" class="hidden absolute left-0 right-0 top-[68px] z-20 flex-col gap-3 border-b bg-white p-5 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0">
          ${links.map(([label,href,key]) => `<a class="font-semibold ${activePage===key?'text-orange-500':'text-slate-600 hover:text-orange-500'}" href="${href}">${label}</a>`).join("")}
          <button id="theme-toggle" class="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold">Switch theme</button>
        </nav>
      </div>
    </header>`;
  document.querySelector("#menu-toggle").addEventListener("click", () => document.querySelector("#main-nav").classList.toggle("hidden"));
  const theme = getTheme();
  applyTheme(theme);
  document.querySelector("#theme-toggle").addEventListener("click", () => {
    const next = getTheme() === "saver" ? "performance" : "saver";
    saveTheme(next); applyTheme(next);
  });
}

export function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const button = document.querySelector("#theme-toggle");
  if (button) button.textContent = theme === "saver" ? "☀ Battery Saver" : "⚡ Performance";
  const header = document.querySelector("#site-header header");
  if (header) {
    header.classList.toggle("bg-white/90", theme === "saver");
    header.classList.toggle("bg-slate-900/95", theme === "performance");
    header.classList.toggle("border-slate-800", theme === "performance");
  }
}

export function renderFooter() {
  document.querySelector("#site-footer").innerHTML = `<footer class="mt-16 border-t border-slate-200 py-8 text-center text-sm muted"><p>Student Laptop Finder · SW302 Assignment 2</p><p class="mt-1">Find a laptop that fits your student life.</p></footer>`;
}

export function renderLaptopCards(laptops, container, options = {}) {
  if (!laptops.length) {
    container.innerHTML = `<div class="surface col-span-full py-12 text-center"><p class="text-lg font-bold">No laptops found</p><p class="muted mt-2">Try changing your search or filters.</p></div>`;
    return;
  }
  container.innerHTML = laptops.map(laptop => {
    const saved = getFavorites().includes(laptop.id);
    return `<article class="laptop-card">
      <a href="details.html?id=${laptop.id}" aria-label="View ${laptop.name} details"><img src="${laptop.image}" alt="${laptop.name}" class="h-44 w-full object-cover" loading="lazy"></a>
      <div class="p-5">
        <div class="flex items-start justify-between gap-2"><div><p class="text-xs font-bold uppercase tracking-wider text-orange-500">${laptop.brand} · ${laptop.category}</p><h3 class="mt-1 text-lg font-bold">${laptop.name}</h3></div><button class="favorite-button rounded-full border px-3 py-2" data-id="${laptop.id}" aria-label="Toggle favorite">${saved ? "♥" : "♡"}</button></div>
        <p class="mt-3 text-xl font-black">${formatPrice(laptop.price)}</p>
        <div class="muted mt-3 grid grid-cols-2 gap-2 text-sm"><span>▣ ${laptop.ramGB} GB RAM</span><span>▤ ${laptop.storageGB} GB</span><span>◷ ${laptop.batteryHours} hrs</span><span>⚖ ${laptop.weightKg} kg</span></div>
        <a href="details.html?id=${laptop.id}" class="btn-action mt-5 w-full">View details</a>
      </div></article>`;
  }).join("");
  container.querySelectorAll(".favorite-button").forEach(button => button.addEventListener("click", () => {
    toggleFavorite(button.dataset.id);
    const saved = getFavorites().includes(Number(button.dataset.id));
    button.textContent = saved ? "♥" : "♡";
    button.classList.toggle("text-red-500", saved);
    document.dispatchEvent(new CustomEvent("favoritesChanged"));
    if (options.onFavorite) options.onFavorite();
  }));
}
