const DATA_URL = "./data/laptops.json";

export async function getLaptops() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Could not load laptop data (${response.status})`);
    return await response.json();
  } catch (error) {
    console.error("Laptop data error:", error);
    throw new Error("Laptop data could not be loaded. Please run the project with VS Code Live Server.");
  }
}
