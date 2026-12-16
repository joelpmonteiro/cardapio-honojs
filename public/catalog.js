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
const cart = new Map();
const addFeedbackTimers = new WeakMap();
const addButtonLabels = new WeakMap();
let activeCategory = "todos";

const formatCurrency = (cents) => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
}).format(cents / 100);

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
  cartFooter.querySelector("[data-cart-open]").disabled = itemCount === 0;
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

    if (quantityButton.dataset.cartAction === "increase") {
      item.quantity += 1;
    } else {
      item.quantity -= 1;
      if (item.quantity <= 0) cart.delete(item.id);
    }

    renderCart();
  }
});

cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});

filterProducts();
renderCart();
