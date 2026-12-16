import type { FC } from "hono/jsx"
import { ListProducts } from "../products/ListProduct"
import { catalogProducts, featuredProduct } from "../products/products"

export const ArticleContent: FC = () => (
    <article class="menu menu--editorial catalog" aria-label="Cardápio da Casa do Almoço">
        <section class="catalog-heading" aria-labelledby="catalog-title">
            <h2 id="catalog-title">Cardápio</h2>
        </section>

        <section class="featured" aria-labelledby="featured-title">
            <div class="featured__copy">
                <p class="badge">Prato do dia</p>
                <h2 id="featured-title">{featuredProduct.title}</h2>
                <p>{featuredProduct.description}</p>
                <div class="featured__price">
                    <strong>
                        {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        }).format(featuredProduct.priceCents / 100)}
                    </strong>
                    <button
                        class="add-featured"
                        type="button"
                        data-add-product={featuredProduct.id}
                        data-product-name={featuredProduct.title}
                        data-product-price={featuredProduct.priceCents}
                        aria-label={`Adicionar ${featuredProduct.title} ao pedido`}
                    >
                        Adicionar <span aria-hidden="true">+</span>
                    </button>
                </div>
            </div>
            <img class="featured__image" src={featuredProduct.image} width={208} height={213} alt={`Prato do dia: ${featuredProduct.title}`} />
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
            <ListProducts item={catalogProducts} />
            <p class="empty-state" data-empty-state hidden>Nenhum prato encontrado. Tente outra busca ou categoria.</p>
        </section>

        <p class="catalog-note">Cardápio demonstrativo. Itens e valores são exemplos.</p>

        <dialog class="cart-dialog" data-cart-dialog aria-labelledby="cart-title">
            <div class="cart-dialog__content">
                <header class="cart-dialog__header">
                    <h2 id="cart-title">Seu pedido</h2>
                    <button class="icon-button" type="button" data-cart-close aria-label="Fechar pedido">×</button>
                </header>
                <p class="cart-empty" data-cart-empty>Seu pedido está vazio. Adicione um prato para começar.</p>
                <ul class="cart-items" data-cart-items></ul>
                <div class="cart-dialog__total">
                    <span>Total do pedido</span>
                    <strong data-cart-dialog-total>R$ 0,00</strong>
                </div>
                <div class="cart-dialog__actions">
                    <button class="cart-save-order" type="button" data-order-save disabled>Salvar pedido neste dispositivo</button>
                    <button class="cart-continue" type="button" data-cart-close>Continuar escolhendo</button>
                </div>
                <p class="order-save-status" data-order-save-status role="status" aria-live="polite"></p>
                <p class="catalog-note">O pedido ficará salvo neste dispositivo e não será enviado ao restaurante.</p>
            </div>
        </dialog>
    </article>
)
