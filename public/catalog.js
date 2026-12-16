const productCards = Array.from(document.querySelectorAll("[data-product-card]"));
const categoryButtons = Array.from(document.querySelectorAll("[data-category-filter] button"));
const searchInput = document.querySelector("[data-product-search]");
const emptyState = document.querySelector("[data-empty-state]");
const resultCount = document.querySelector("[data-result-count]");
const cartFooter = document.querySelector("[data-cart-footer]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartDialog = document.querySelector("[data-cart-dialog]");
const cartDialogTotal = document.querySelector("[data-cart-dialog-total]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const orderSaveButton = document.querySelector("[data-order-save]");
const orderSaveStatus = document.querySelector("[data-order-save-status]");
const orderStatus = document.querySelector("[data-order-status]");
const menuButton = document.querySelector("[data-menu-open]");
const menuDialog = document.querySelector("[data-menu-dialog]");
const addressDialog = document.querySelector("[data-address-dialog]");
const addressForm = document.querySelector("[data-address-form]");
const addressStatus = document.querySelector("[data-address-status]");
const addressClearButton = document.querySelector("[data-address-clear]");
const historyDialog = document.querySelector("[data-history-dialog]");
const historyList = document.querySelector("[data-history-list]");
const historyEmpty = document.querySelector("[data-history-empty]");
const historyStatus = document.querySelector("[data-history-status]");
const loginDialog = document.querySelector("[data-login-dialog]");
const cart = new Map();
const addFeedbackTimers = new WeakMap();
const addButtonLabels = new WeakMap();
const addressStorageKey = "casa-do-almoco:delivery-address";
const orderHistoryStorageKey = "casa-do-almoco:order-history";
let savedAddress = null;
let savedCartSignature = null;
let activeCategory = "todos";

const formatCurrency = (cents) => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
}).format(cents / 100);

function updateSavedAddress(address) {
  savedAddress = address;
  const streetInput = addressForm.querySelector('[name="street"]');
  const referenceInput = addressForm.querySelector('[name="reference"]');
  streetInput.value = address ? address.street : "";
  referenceInput.value = address ? address.reference || "" : "";
  addressClearButton.hidden = !address;
}

function restoreSavedAddress() {
  try {
    const storedAddress = window.localStorage.getItem(addressStorageKey);
    if (!storedAddress) return;

    const address = JSON.parse(storedAddress);
    if (!address || typeof address.street !== "string" || !address.street.trim()) {
      throw new TypeError("O endereço salvo tem um formato inválido.");
    }

    updateSavedAddress({
      street: address.street.trim(),
      reference: typeof address.reference === "string" ? address.reference.trim() : "",
    });
    addressStatus.textContent = "Endereço recuperado deste dispositivo.";
  } catch (error) {
    console.error("Não foi possível carregar o endereço salvo.", error);
    addressStatus.textContent = "Não foi possível carregar o endereço salvo.";
  }
}

function readOrderHistory() {
  const storedHistory = window.localStorage.getItem(orderHistoryStorageKey);
  if (!storedHistory) return [];

  const orders = JSON.parse(storedHistory);
  if (!Array.isArray(orders)) {
    throw new TypeError("O histórico salvo tem um formato inválido.");
  }

  return orders.filter((order) => (
    order &&
    typeof order.createdAt === "string" &&
    Number.isInteger(order.totalCents) &&
    Array.isArray(order.items) &&
    order.items.every((item) => (
      item &&
      typeof item.name === "string" &&
      Number.isInteger(item.quantity) &&
      Number.isInteger(item.priceCents)
    ))
  ));
}

function renderOrderHistory() {
  historyList.replaceChildren();
  historyStatus.textContent = "";

  let orders;
  try {
    orders = readOrderHistory();
  } catch (error) {
    console.error("Não foi possível carregar o histórico de pedidos.", error);
    historyEmpty.hidden = true;
    historyStatus.textContent = "Não foi possível carregar o histórico salvo neste dispositivo.";
    return;
  }

  historyEmpty.hidden = orders.length > 0;
  orders.forEach((order) => {
    const item = document.createElement("li");
    item.className = "history-item";

    const heading = document.createElement("div");
    heading.className = "history-item__heading";
    const date = document.createElement("span");
    date.className = "history-item__date";
    const parsedDate = new Date(order.createdAt);
    date.textContent = Number.isNaN(parsedDate.getTime())
      ? "Data não disponível"
      : new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(parsedDate);

    const total = document.createElement("strong");
    total.textContent = formatCurrency(order.totalCents);
    heading.append(date, total);

    const details = document.createElement("p");
    details.className = "history-item__details";
    details.textContent = order.items.map((entry) => `${entry.quantity} × ${entry.name}`).join(", ");
    item.append(heading, details);

    if (order.address && typeof order.address.street === "string") {
      const address = document.createElement("p");
      address.className = "history-item__address";
      address.textContent = `Entrega: ${order.address.street}`;
      item.append(address);
    }

    historyList.append(item);
  });
}

function filterProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visibleCount = 0;

  productCards.forEach((card) => {
    const wasHidden = card.hidden;
    const categoryMatches = activeCategory === "todos" || card.dataset.category === activeCategory;
    const searchText = card.dataset.searchText.toLocaleLowerCase("pt-BR");
    const searchMatches = searchText.includes(query);
    card.hidden = !categoryMatches || !searchMatches;
    if (!card.hidden) {
      if (wasHidden) animateProductIn(card, visibleCount);
      visibleCount += 1;
    }
  });

  emptyState.hidden = visibleCount > 0;
  resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "opção" : "opções"}`;
}

function animateProductIn(card, index) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof card.animate !== "function") return;

  card.animate(
    [
      { opacity: 0, transform: "translateY(8px) scale(.99)" },
      { opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    {
      duration: 250,
      delay: Math.min(index, 4) * 30,
      easing: "cubic-bezier(.2, 0, 0, 1)",
    },
  );
}

function renderCart() {
  let itemCount = 0;
  let totalCents = 0;
  cartItems.replaceChildren();

  cart.forEach((item) => {
    itemCount += item.quantity;
    totalCents += item.priceCents * item.quantity;

    const row = document.createElement("li");
    row.className = "cart-item";

    const copy = document.createElement("div");
    const name = document.createElement("p");
    name.className = "cart-item__name";
    name.textContent = item.name;
    const price = document.createElement("p");
    price.className = "cart-item__price";
    price.textContent = formatCurrency(item.priceCents * item.quantity);
    copy.append(name, price);

    const quantity = document.createElement("div");
    quantity.className = "cart-quantity";
    quantity.setAttribute("aria-label", `Quantidade de ${item.name}`);
    quantity.append(
      createQuantityButton("Diminuir quantidade de", "decrease", item, "−"),
    );

    const count = document.createElement("span");
    count.textContent = String(item.quantity);
    count.setAttribute("aria-live", "polite");
    quantity.append(count);
    quantity.append(
      createQuantityButton("Aumentar quantidade de", "increase", item, "+"),
    );

    row.append(copy, quantity);
    cartItems.append(row);
  });

  const itemLabel = `${itemCount} ${itemCount === 1 ? "item" : "itens"} no pedido`;
  cartCount.textContent = itemLabel;
  cartTotal.textContent = formatCurrency(totalCents);
  cartDialogTotal.textContent = formatCurrency(totalCents);
  cartEmpty.hidden = itemCount > 0;
  cartItems.hidden = itemCount === 0;
  cartFooter.hidden = itemCount === 0;
  const alreadySaved = savedCartSignature === getCartSignature();
  orderSaveButton.disabled = itemCount === 0 || alreadySaved;
  orderSaveButton.textContent = alreadySaved ? "Pedido salvo" : "Salvar pedido neste dispositivo";
  cartFooter.querySelector("[data-cart-open]").disabled = itemCount === 0;
}

function getCartSignature() {
  return JSON.stringify(
    Array.from(cart.values())
      .map(({ id, quantity }) => ({ id, quantity }))
      .sort((first, second) => first.id.localeCompare(second.id)),
  );
}

function markCartChanged() {
  savedCartSignature = null;
  orderSaveStatus.textContent = "";
  orderStatus.textContent = "";
}

function saveCurrentOrder() {
  if (cart.size === 0) return;

  const cartSignature = getCartSignature();
  const order = {
    createdAt: new Date().toISOString(),
    items: Array.from(cart.values(), (item) => ({ ...item })),
    totalCents: Array.from(cart.values()).reduce(
      (total, item) => total + item.priceCents * item.quantity,
      0,
    ),
    address: savedAddress ? { ...savedAddress } : null,
  };

  try {
    const history = readOrderHistory();
    history.unshift(order);
    window.localStorage.setItem(orderHistoryStorageKey, JSON.stringify(history.slice(0, 20)));
  } catch (error) {
    console.error("Não foi possível salvar o pedido neste dispositivo.", error);
    orderSaveStatus.textContent = "Não foi possível salvar o pedido neste dispositivo.";
    orderStatus.textContent = "Não foi possível salvar o pedido neste dispositivo.";
    return;
  }

  savedCartSignature = cartSignature;
  orderSaveStatus.textContent = "Pedido salvo no histórico. Seu carrinho continua aqui.";
  orderStatus.textContent = "Pedido salvo neste dispositivo. Consulte-o no histórico.";
  renderCart();
  cartDialog.close();
}

function createQuantityButton(label, action, item, text) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.setAttribute("aria-label", `${label} ${item.name}`);
  button.dataset.cartAction = action;
  button.dataset.cartId = item.id;
  return button;
}

function addProduct(button) {
  const id = button.dataset.addProduct;
  const name = button.dataset.productName;
  const priceCents = Number(button.dataset.productPrice);

  if (!id || !name || !Number.isInteger(priceCents) || priceCents < 0) {
    console.error("Não foi possível adicionar o produto: dados inválidos.", button);
    return;
  }

  markCartChanged();
  const existing = cart.get(id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.set(id, { id, name, priceCents, quantity: 1 });
  }

  renderCart();
  showAddedFeedback(button, name);
}

function showAddedFeedback(button, name) {
  if (!addButtonLabels.has(button)) {
    addButtonLabels.set(button, button.getAttribute("aria-label"));
  }

  const previousTimer = addFeedbackTimers.get(button);
  if (previousTimer) window.clearTimeout(previousTimer);

  button.classList.add("is-added");
  button.setAttribute("aria-label", `${name} adicionado ao pedido`);

  const timer = window.setTimeout(() => {
    button.classList.remove("is-added");
    const originalLabel = addButtonLabels.get(button);
    if (originalLabel) button.setAttribute("aria-label", originalLabel);
    else button.removeAttribute("aria-label");
    addFeedbackTimers.delete(button);
  }, 700);
  addFeedbackTimers.set(button, timer);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((categoryButton) => {
      const selected = categoryButton === button;
      categoryButton.classList.toggle("selected", selected);
      categoryButton.setAttribute("aria-pressed", String(selected));
    });
    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const menuOpenButton = target.closest("[data-menu-open]");
  if (menuOpenButton instanceof HTMLButtonElement) {
    menuButton.setAttribute("aria-expanded", "true");
    menuDialog.showModal();
    return;
  }

  const menuCloseTarget = target.closest("[data-menu-close]");
  if (menuCloseTarget) {
    menuDialog.close();
    return;
  }

  const addressOpenButton = target.closest("[data-address-open]");
  if (addressOpenButton instanceof HTMLButtonElement) {
    menuDialog.close();
    addressDialog.showModal();
    return;
  }

  const addressCloseButton = target.closest("[data-address-close]");
  if (addressCloseButton instanceof HTMLButtonElement) {
    addressDialog.close();
    return;
  }

  const historyOpenButton = target.closest("[data-history-open]");
  if (historyOpenButton instanceof HTMLButtonElement) {
    if (menuDialog.open) menuDialog.close();
    renderOrderHistory();
    historyDialog.showModal();
    return;
  }

  const historyCloseButton = target.closest("[data-history-close]");
  if (historyCloseButton instanceof HTMLButtonElement) {
    historyDialog.close();
    return;
  }

  const loginOpenButton = target.closest("[data-login-open]");
  if (loginOpenButton instanceof HTMLButtonElement) {
    if (menuDialog.open) menuDialog.close();
    loginDialog.showModal();
    return;
  }

  const loginCloseButton = target.closest("[data-login-close]");
  if (loginCloseButton instanceof HTMLButtonElement) {
    loginDialog.close();
    return;
  }

  const saveOrderButton = target.closest("[data-order-save]");
  if (saveOrderButton instanceof HTMLButtonElement && !saveOrderButton.disabled) {
    saveCurrentOrder();
    return;
  }

  const clearAddressButton = target.closest("[data-address-clear]");
  if (clearAddressButton instanceof HTMLButtonElement) {
    try {
      window.localStorage.removeItem(addressStorageKey);
      updateSavedAddress(null);
      addressStatus.textContent = "Endereço removido deste dispositivo.";
    } catch (error) {
      console.error("Não foi possível remover o endereço salvo.", error);
      addressStatus.textContent = "Não foi possível remover o endereço salvo.";
    }
    return;
  }

  const addButton = target.closest("[data-add-product]");
  if (addButton instanceof HTMLButtonElement) {
    addProduct(addButton);
    return;
  }

  const openButton = target.closest("[data-cart-open]");
  if (openButton instanceof HTMLButtonElement && !openButton.disabled) {
    cartDialog.showModal();
    return;
  }

  const closeButton = target.closest("[data-cart-close]");
  if (closeButton instanceof HTMLButtonElement) {
    cartDialog.close();
    return;
  }

  const quantityButton = target.closest("[data-cart-action]");
  if (quantityButton instanceof HTMLButtonElement) {
    const item = cart.get(quantityButton.dataset.cartId);
    if (!item) return;

    markCartChanged();
    if (quantityButton.dataset.cartAction === "increase") {
      item.quantity += 1;
    } else {
      item.quantity -= 1;
      if (item.quantity <= 0) cart.delete(item.id);
    }

    renderCart();
  }
});

addressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(addressForm);
  const address = {
    street: String(formData.get("street") || "").trim(),
    reference: String(formData.get("reference") || "").trim(),
  };

  if (!address.street) {
    addressForm.querySelector('[name="street"]').reportValidity();
    return;
  }

  try {
    window.localStorage.setItem(addressStorageKey, JSON.stringify(address));
    updateSavedAddress(address);
    addressStatus.textContent = "Endereço salvo neste dispositivo.";
  } catch (error) {
    console.error("Não foi possível salvar o endereço neste dispositivo.", error);
    addressStatus.textContent = "Não foi possível salvar o endereço neste dispositivo.";
  }
});

cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});

menuDialog.addEventListener("click", (event) => {
  if (event.target === menuDialog) menuDialog.close();
});

menuDialog.addEventListener("close", () => {
  menuButton.setAttribute("aria-expanded", "false");
});

addressDialog.addEventListener("click", (event) => {
  if (event.target === addressDialog) addressDialog.close();
});

historyDialog.addEventListener("click", (event) => {
  if (event.target === historyDialog) historyDialog.close();
});

loginDialog.addEventListener("click", (event) => {
  if (event.target === loginDialog) loginDialog.close();
});

restoreSavedAddress();
filterProducts();
renderCart();
