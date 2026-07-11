const messagesEl = document.querySelector("#messages");
const quickActionsEl = document.querySelector("#quickActions");
const form = document.querySelector("#chatForm");
const input = document.querySelector("#userInput");
const resetButton = document.querySelector("#resetButton");
const botStateEl = document.querySelector("#botState");
const statusDotEl = document.querySelector("#statusDot");

const RETURN_LINK = "https://northstar.example.com/returns";

const productCatalog = {
  rain: [
    {
      name: "Rain Jackets",
      category: "Rain jackets",
      image: "assets/rain-shell.svg",
      url: "product.html?id=rain-jackets",
    },
    {
      name: "Waterproof Shell Layers",
      category: "Waterproof layers",
      image: "assets/waterproof-pants.svg",
      url: "product.html?id=waterproof-shell-layers",
    },
    {
      name: "Rain Accessories",
      category: "Rain accessories",
      image: "assets/pack-cover.svg",
      url: "product.html?id=rain-accessories",
    },
  ],
  cold: [
    {
      name: "Insulated Jackets",
      category: "Insulated jackets",
      image: "assets/insulated-jacket.svg",
      url: "product.html?id=insulated-jackets",
    },
    {
      name: "Thermal Base Layers",
      category: "Base layers",
      image: "assets/thermal-layers.svg",
      url: "product.html?id=thermal-base-layers",
    },
    {
      name: "Cold-Weather Gloves",
      category: "Cold-weather gloves",
      image: "assets/cold-gloves.svg",
      url: "product.html?id=cold-weather-gloves",
    },
  ],
  camping: [
    {
      name: "Tents",
      category: "Tents",
      image: "assets/tent.svg",
      url: "product.html?id=tents",
    },
    {
      name: "Sleeping Bags",
      category: "Sleeping bags",
      image: "assets/sleeping-bag.svg",
      url: "product.html?id=sleeping-bags",
    },
    {
      name: "Camp Cookware",
      category: "Camp cookware",
      image: "assets/cook-kit.svg",
      url: "product.html?id=camp-cookware",
    },
  ],
  hiking: [
    {
      name: "Hiking Boots",
      category: "Hiking boots",
      image: "assets/hiking-boots.svg",
      url: "product.html?id=hiking-boots",
    },
    {
      name: "Moisture-Wicking Tops",
      category: "Moisture-wicking tops",
      image: "assets/hiking-top.svg",
      url: "product.html?id=moisture-wicking-tops",
    },
    {
      name: "Day Packs",
      category: "Day packs",
      image: "assets/day-pack.svg",
      url: "product.html?id=day-packs",
    },
  ],
};

const orderStatuses = {
  "111": "Order #111 is shipped and arriving tomorrow.",
  "222": "Order #222 is processing and ships in 24 hours.",
  "333": "Order #333 was delivered. Did everything arrive in good condition?",
};

const mainActions = [
  { label: "Track order", value: "track my order" },
  { label: "Returns & exchanges", value: "return policy" },
  { label: "Product recommendation", value: "recommend gear" },
  { label: "Shipping info", value: "shipping information" },
  { label: "Live agent", value: "live agent" },
];

let state;

function initialState() {
  return {
    mode: "main",
    fallbackCount: 0,
    recommendation: {
      activity: null,
      condition: null,
    },
  };
}

function startConversation() {
  state = initialState();
  messagesEl.innerHTML = "";
  setBotState("Chatbot ready");
  addBotMessage(
    "Hi, I’m North Star Support Bot. I can help with order tracking, returns and exchanges, shipping info, gear recommendations, or connecting you to a live agent."
  );
  renderActions(mainActions);
  input.focus();
}

function normalize(text) {
  return text.toLowerCase().replace(/[^\w\s#]/g, " ").replace(/\s+/g, " ").trim();
}

function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `message-row ${sender}-row`;

  if (sender === "bot") {
    const avatar = document.createElement("img");
    avatar.className = "bot-avatar";
    avatar.src = "assets/north-star-logo.png";
    avatar.alt = "North Star";
    row.appendChild(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = `message ${sender}`;
  bubble.textContent = text;

  row.appendChild(bubble);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addBotMessage(text) {
  addMessage(text, "bot");
}

function addUserMessage(text) {
  addMessage(text, "user");
}

function addProductCards(products) {
  const row = document.createElement("div");
  row.className = "message-row";

  const wrapper = document.createElement("div");
  wrapper.className = "product-recommendations";
  wrapper.setAttribute("aria-label", "Recommended product categories");

  products.forEach((product) => {
    const link = document.createElement("a");
    link.className = "product-card";
    link.href = product.url;
    link.setAttribute("aria-label", `View ${product.name}`);

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const details = document.createElement("span");
    details.className = "product-details";

    const name = document.createElement("strong");
    name.textContent = product.name;

    const category = document.createElement("span");
    category.textContent = product.category;

    details.append(name, category);
    link.append(image, details);
    wrapper.appendChild(link);
  });

  row.appendChild(wrapper);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function renderActions(actions) {
  quickActionsEl.innerHTML = "";
  actions.forEach((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.addEventListener("click", () => {
      addUserMessage(action.label);
      handleUserInput(action.value);
    });
    quickActionsEl.appendChild(button);
  });
}

function setBotState(label, live = false) {
  botStateEl.textContent = label;
  statusDotEl.classList.toggle("live", live);
}

function detectIntent(text) {
  const normalized = normalize(text);

  if (/(main menu|menu|start over|go back|back to bot|return to chatbot|chatbot|help options)/.test(normalized)) {
    return "main";
  }

  if (/(agent|human|person|representative|support rep|live chat|live agent|talk to someone|speak to someone)/.test(normalized)) {
    return "handoff";
  }

  if (/(order|package|shipment|tracking|track|where is my|where's my|arriving|delivery status)/.test(normalized)) {
    return "order";
  }

  if (/(return|exchange|refund|send back|wrong size|doesn t fit|does not fit)/.test(normalized)) {
    return "returns";
  }

  if (/(ship|shipping|delivery|standard|expedited|how long)/.test(normalized)) {
    return "shipping";
  }

  if (/(recommend|suggest|gear|product|jacket|boots|tent|sleeping bag|backpack|camping|hiking|rain|cold|snow|trail)/.test(normalized)) {
    return "recommendation";
  }

  return "fallback";
}

function handleUserInput(rawText) {
  const text = rawText.trim();
  if (!text) return;

  if (state.mode === "awaitingOrder") {
    handleOrderNumber(text);
    return;
  }

  if (state.mode === "recommendActivity") {
    handleRecommendationActivity(text);
    return;
  }

  if (state.mode === "recommendCondition") {
    handleRecommendationCondition(text);
    return;
  }

  if (state.mode === "liveAgent") {
    handleLiveAgentMessage(text);
    return;
  }

  const intent = detectIntent(text);

  if (intent !== "fallback") {
    state.fallbackCount = 0;
  }

  switch (intent) {
    case "main":
      showMainMenu();
      break;
    case "handoff":
      startLiveAgent();
      break;
    case "order":
      askForOrderNumber();
      break;
    case "returns":
      showReturns();
      break;
    case "shipping":
      showShipping();
      break;
    case "recommendation":
      startRecommendation();
      break;
    default:
      handleFallback();
  }
}

function showMainMenu() {
  state.mode = "main";
  state.recommendation = { activity: null, condition: null };
  setBotState("Chatbot ready");
  addBotMessage("You’re back at the main menu. What can I help with next?");
  renderActions(mainActions);
}

function askForOrderNumber() {
  state.mode = "awaitingOrder";
  setBotState("Order tracking");
  addBotMessage("Sure, I can check that. Please enter your order number: 111, 222, or 333.");
  renderActions([
    { label: "Order #111", value: "111" },
    { label: "Order #222", value: "222" },
    { label: "Order #333", value: "333" },
    { label: "Main menu", value: "main menu" },
  ]);
}

function handleOrderNumber(text) {
  const intent = detectIntent(text);

  if (intent === "main") {
    showMainMenu();
    return;
  }

  if (intent === "handoff") {
    startLiveAgent();
    return;
  }

  const orderNumber = text.match(/\d+/)?.[0];

  if (orderNumber && orderStatuses[orderNumber]) {
    addBotMessage(`${orderStatuses[orderNumber]}\n\nAnything else I can help with?`);
    state.mode = "main";
    renderActions(mainActions);
    setBotState("Chatbot ready");
    return;
  }

  addBotMessage("I couldn’t find that order number. Please check the number and try again, or return to the main menu.");
  renderActions([
    { label: "Try #111", value: "111" },
    { label: "Try #222", value: "222" },
    { label: "Try #333", value: "333" },
    { label: "Live agent", value: "live agent" },
    { label: "Main menu", value: "main menu" },
  ]);
}

function showReturns() {
  state.mode = "main";
  setBotState("Returns & exchanges");
  addBotMessage(
    `North Star accepts returns and exchanges within 30 days. Items must be unused and in the original packaging.\n\nYou can start a return here: ${RETURN_LINK}\n\nWhat would you like to do next?`
  );
  renderActions(mainActions);
}

function showShipping() {
  state.mode = "main";
  setBotState("Shipping information");
  addBotMessage(
    "Shipping options:\n\nStandard shipping: 3-5 business days.\nExpedited shipping: 1-2 business days.\n\nWhat else can I help with?"
  );
  renderActions(mainActions);
}

function startRecommendation() {
  state.mode = "recommendActivity";
  state.recommendation = { activity: null, condition: null };
  setBotState("Product recommendation");
  addBotMessage("Happy to help you gear up. What are you shopping for: hiking, camping, cold weather, or rain protection?");
  renderActions([
    { label: "Hiking", value: "hiking" },
    { label: "Camping", value: "camping" },
    { label: "Cold weather", value: "cold weather" },
    { label: "Rain protection", value: "rain protection" },
    { label: "Main menu", value: "main menu" },
  ]);
}

function handleRecommendationActivity(text) {
  const intent = detectIntent(text);

  if (intent === "main") {
    showMainMenu();
    return;
  }

  if (intent === "handoff") {
    startLiveAgent();
    return;
  }

  state.recommendation.activity = normalize(text);
  state.mode = "recommendCondition";
  addBotMessage("Got it. One more question: will this be for mild, wet, or cold conditions?");
  renderActions([
    { label: "Mild", value: "mild" },
    { label: "Wet", value: "wet" },
    { label: "Cold", value: "cold" },
    { label: "Main menu", value: "main menu" },
  ]);
}

function handleRecommendationCondition(text) {
  const intent = detectIntent(text);

  if (intent === "main") {
    showMainMenu();
    return;
  }

  if (intent === "handoff") {
    startLiveAgent();
    return;
  }

  state.recommendation.condition = normalize(text);
  const recommendationType = getRecommendationType(state.recommendation.activity, state.recommendation.condition);
  const recommendation = getRecommendationText(recommendationType);
  addBotMessage(`${recommendation}\n\nWant help with anything else?`);
  addProductCards(productCatalog[recommendationType]);
  state.mode = "main";
  setBotState("Chatbot ready");
  renderActions(mainActions);
}

function getRecommendationType(activity, condition) {
  const combined = `${activity} ${condition}`;

  if (/(rain|wet|storm|water)/.test(combined)) {
    return "rain";
  }

  if (/(cold|snow|winter|freezing)/.test(combined)) {
    return "cold";
  }

  if (/(camp|tent|sleep|overnight)/.test(combined)) {
    return "camping";
  }

  if (/(hike|trail|walk|trek|mild)/.test(combined)) {
    return "hiking";
  }

  return "hiking";
}

function getRecommendationText(type) {
  const recommendationText = {
    rain: "I recommend starting with rain jackets and waterproof shell layers. They’re the best category for wet trails, camp setup, and changing weather.",
    cold: "I recommend insulated jackets, thermal base layers, and cold-weather gloves. Those categories will keep warmth and layering covered.",
    camping: "I recommend tents, sleeping bags, and camp cookware. Those categories cover the core overnight camping setup.",
    hiking: "I recommend hiking boots, moisture-wicking tops, and day packs. Those categories are practical for comfort and support on the trail.",
  };

  return recommendationText[type];
}

function startLiveAgent() {
  state.mode = "liveAgent";
  setBotState("Live Agent state", true);
  addBotMessage(
    "I’m connecting you to a simulated Live Agent now. A support teammate would continue from here.\n\nYou can type “main menu” anytime to return to the chatbot."
  );
  renderActions([
    { label: "Return to main menu", value: "main menu" },
    { label: "Continue with agent", value: "continue with agent" },
  ]);
}

function handleLiveAgentMessage(text) {
  if (detectIntent(text) === "main") {
    showMainMenu();
    return;
  }

  addBotMessage(
    "You’re still in the simulated Live Agent state. I’ve noted your message for the agent. Type “main menu” when you’d like to return to the chatbot."
  );
  renderActions([
    { label: "Return to main menu", value: "main menu" },
    { label: "Continue with agent", value: "continue with agent" },
  ]);
}

function handleFallback() {
  state.fallbackCount += 1;

  if (state.fallbackCount >= 2) {
    addBotMessage("I’m still not catching that clearly, so I’ll move you to a simulated Live Agent for help.");
    startLiveAgent();
    return;
  }

  addBotMessage(
    "I didn’t understand that. I can help with order tracking, returns and exchanges, shipping info, product recommendations, or connect you to a live agent."
  );
  renderActions([
    ...mainActions,
    { label: "Try again", value: "" },
  ]);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  addUserMessage(text);
  handleUserInput(text);
});

resetButton.addEventListener("click", startConversation);

startConversation();
