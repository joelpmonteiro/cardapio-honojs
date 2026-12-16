import type { FC } from "hono/jsx"

export const Footer: FC = (props) => (
    <footer class="order" aria-label="Resumo do pedido" data-cart-footer>
        {props.children}
    </footer>
)