const products = {
  "rain-jackets": {
    name: "Rain Jackets",
    category: "Rain jackets",
    image: "assets/rain-shell.svg",
    description: "A recommended category for wet trails, camp setup, and changing weather.",
  },
  "waterproof-shell-layers": {
    name: "Waterproof Shell Layers",
    category: "Waterproof layers",
    image: "assets/waterproof-pants.svg",
    description: "A recommended category for adding weather protection over outdoor clothing.",
  },
  "rain-accessories": {
    name: "Rain Accessories",
    category: "Rain accessories",
    image: "assets/pack-cover.svg",
    description: "A recommended category for protecting gear and staying prepared in rain.",
  },
  "insulated-jackets": {
    name: "Insulated Jackets",
    category: "Insulated jackets",
    image: "assets/insulated-jacket.svg",
    description: "A recommended category for cold-weather hikes, campsite evenings, and winter travel.",
  },
  "thermal-base-layers": {
    name: "Thermal Base Layers",
    category: "Base layers",
    image: "assets/thermal-layers.svg",
    description: "A recommended category for warmth, comfort, and practical cold-weather layering.",
  },
  "cold-weather-gloves": {
    name: "Cold-Weather Gloves",
    category: "Cold-weather gloves",
    image: "assets/cold-gloves.svg",
    description: "A recommended category for keeping hands warm during cold hikes and camp tasks.",
  },
  "tents": {
    name: "Tents",
    category: "Tents",
    image: "assets/tent.svg",
    description: "A recommended category for weekend camping trips and simple overnight setups.",
  },
  "sleeping-bags": {
    name: "Sleeping Bags",
    category: "Sleeping bags",
    image: "assets/sleeping-bag.svg",
    description: "A recommended category for comfortable nights at camp.",
  },
  "camp-cookware": {
    name: "Camp Cookware",
    category: "Camp cookware",
    image: "assets/cook-kit.svg",
    description: "A recommended category for simple meals, hot drinks, and campsite prep.",
  },
  "hiking-boots": {
    name: "Hiking Boots",
    category: "Hiking boots",
    image: "assets/hiking-boots.svg",
    description: "A recommended category for trail comfort, grip, and day-hike stability.",
  },
  "moisture-wicking-tops": {
    name: "Moisture-Wicking Tops",
    category: "Moisture-wicking tops",
    image: "assets/hiking-top.svg",
    description: "A recommended category for breathable comfort on active trail days.",
  },
  "day-packs": {
    name: "Day Packs",
    category: "Day packs",
    image: "assets/day-pack.svg",
    description: "A recommended category for layers, snacks, water, and everyday outdoor essentials.",
  },
};

const params = new URLSearchParams(window.location.search);
const product = products[params.get("id")] || products["day-packs"];

document.title = `${product.name} | North Star`;
document.querySelector("#productImage").src = product.image;
document.querySelector("#productImage").alt = product.name;
document.querySelector("#productCategory").textContent = product.category;
document.querySelector("#productName").textContent = product.name;
document.querySelector("#productDescription").textContent = product.description;
