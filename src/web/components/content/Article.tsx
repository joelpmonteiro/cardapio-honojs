import type { FC } from "hono/jsx"
import { Footer } from "../footer/Footer"
import { CartFooter } from "../cart/CartFooter"
import { ListProducts } from "../products/ListProduct"
import type { products } from "../products/ListProduct.model"

const products: products[] = [
    {
        id: "bife-acebolado",
        category: "pratos",
        title: "Bife acebolado",
        description: "Arroz, feijão e farofa",
        priceCents: 2990,
        image: "/img/bife.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "feijoada",
        category: "pratos",
        title: "Feijoada",
        description: "Couve, arroz e laranja",
        priceCents: 3290,
        image: "/img/feijoada.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "marmita-de-frango",
        category: "marmitas",
        title: "Marmita de frango",
        description: "Frango grelhado, arroz, feijão e salada",
        priceCents: 2690,
        image: "/img/frango.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "marmita-caseira",
        category: "marmitas",
        title: "Marmita caseira",
        description: "Uma seleção especial do dia",
        priceCents: 2790,
        image: "/img/prato-dia.webp",
        tamanho: { w: "80", h: "76" },
    },
]

export const ArticleContent: FC = () => (
    <article class="menu menu--editorial catalog" aria-label="Cardápio da Casa do Almoço">
        <header class="restaurant">
            <img class="restaurant__logo" src="/img/logo-casa-do-almoco.svg" width="56" height="56" alt="" aria-hidden="true" />
            <div class="restaurant__copy">
                <h1>Casa do Almoço</h1>
                <p>Entrega a partir das 11h</p>
            </div>
        </header>

        <section class="catalog-heading" aria-labelledby="catalog-title">
            <h2 id="catalog-title">Cardápio</h2>
        </section>

        <section class="featured" aria-labelledby="featured-title">
            <div class="featured__copy">
                <p class="badge">Prato do dia</p>
                <h2 id="featured-title">Frango grelhado</h2>
                <p>Arroz, feijão e salada</p>
                <div class="featured__price">
                    <strong>R$ 24,90</strong>
                    <button
                        class="add-featured"
                        type="button"
                        data-add-product="frango-grelhado"
                        data-product-name="Frango grelhado"
                        data-product-price="2490"
                        aria-label="Adicionar frango grelhado ao pedido"
                    >
                        Adicionar <span aria-hidden="true">+</span>
                    </button>
                </div>
            </div>
            <img class="featured__image" src="/img/prato-dia.webp" width="208" height="213" alt="Prato com frango, arroz, feijão e salada" />
        </section>

        <div class="catalog-toolbar">
            <nav class="chips" aria-label="Filtrar por categoria" data-category-filter>
                <button class="selected" type="button" data-category="todos" aria-pressed="true">Todos</button>
                <button type="button" data-category="pratos" aria-pressed="false">Pratos</button>
                <button type="button" data-category="marmitas" aria-pressed="false">Marmitas</button>
            </nav>
            <label class="search">
                <span class="search__icon" aria-hidden="true"></span>
                <span class="visually-hidden">Buscar no cardápio</span>
                <input type="search" placeholder="Buscar no cardápio" autocomplete="off" data-product-search />
            </label>
        </div>

        <section class="offerings" aria-labelledby="popular-title">
            <div class="offerings__heading">
                <div>
                    <h2 id="popular-title">Pratos e marmitas</h2>
                </div>
                <p class="result-count" data-result-count aria-live="polite"></p>
            </div>
            <ListProducts item={products} />
            <p class="empty-state" data-empty-state hidden>Nenhum prato encontrado. Tente outra busca ou categoria.</p>
        </section>

        <p class="catalog-note">Cardápio demonstrativo. Itens e valores são exemplos.</p>

        <Footer>
            <CartFooter priceStr="0,00" totalItens={0} />
        </Footer>

        <dialog class="cart-dialog" data-cart-dialog aria-labelledby="cart-title">
            <div class="cart-dialog__content">
                <header class="cart-dialog__header">
                    <div>
                        <p class="eyebrow">Casa do Almoço</p>
                        <h2 id="cart-title">Seu pedido</h2>
                    </div>
                    <button class="icon-button" type="button" data-cart-close aria-label="Fechar pedido">×</button>
                </header>
                <p class="cart-empty" data-cart-empty>Seu pedido está vazio. Adicione um prato para começar.</p>
                <ul class="cart-items" data-cart-items></ul>
                <div class="cart-dialog__total">
                    <span>Total do pedido</span>
                    <strong data-cart-dialog-total>R$ 0,00</strong>
                </div>
                <button class="cart-continue" type="button" data-cart-close>Continuar escolhendo</button>
                <p class="catalog-note">Demonstração: o pedido não será enviado.</p>
            </div>
        </dialog>
    </article>
)
