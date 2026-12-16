import type { FC } from "hono/jsx"
import { LayoutContent } from "../app"
import type { ISitePropsData } from "../layout/type"
import { ArticleContent } from "../components/content/Article"
import { CartFooter } from "../components/cart/CartFooter"
import { Footer } from "../components/footer/Footer"
import { RestaurantHeader } from "../components/header/RestaurantHeader"

export const HomeWeb: FC<ISitePropsData> = (props) => {
    return (
        <LayoutContent
            {...props}
            title={props.title ?? "Casa do Almoço | Cardápio"}
            description={props.description ?? "Confira o cardápio da Casa do Almoço e monte seu pedido."}
            image={props.image ?? "/img/prato-dia.webp"}
        >
            <>
                <RestaurantHeader />
                <main class="board" id="home">
                    <ArticleContent />
                    <p class="visually-hidden" data-order-status role="status" aria-live="polite"></p>
                </main>
                <aside class="order" aria-label="Resumo do pedido" data-cart-footer hidden>
                    <CartFooter priceStr="0,00" totalItens={0} />
                </aside>
                <Footer />
            </>
        </LayoutContent>
    )
}