import type { FC } from "hono/jsx";
import type { ICartFooter } from "./CartFooter.model"

export const CartFooter: FC<ICartFooter> = (props) => (
    <>
        <span class="order__summary">
            <span class="order__count" data-cart-count aria-live="polite">
                {props.totalItens} itens no pedido
            </span>
            <strong class="order__total" data-cart-total>R$ {props.priceStr}</strong>
        </span>
        <button class="order__button" type="button" data-cart-open disabled>
            Ver pedido <span aria-hidden="true">→</span>
        </button>
    </>
)