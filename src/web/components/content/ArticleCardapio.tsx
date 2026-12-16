import type { FC } from "hono/jsx";
import { ListProducts } from "../products/ListProduct";
const products = [
    {
        "title": "Bife acebolado",
        "description": "Arroz, feijão e farofa",
        "priceCents": 2990,
        "image": "public/img/bife.webp",
        "tamanho": {
            "w": "80",
            "h": "76"
        }
    },
    {
        "title": "Feijoada",
        "description": "Couve, arroz e laranja",
        "priceCents": 3290,
        "image": "public/img/bife.webp",
        "tamanho": {
            "w": "80",
            "h": "76"
        }
    }
]

export const ArticleCardapio: FC = () => {
    return (
        <section class="direction" aria-labelledby="title-b">
            <header class="direction__intro">
                <h2 id="title-b">B <span>Pedido rápido</span></h2>
                <p>Mais opções visíveis, com foco na escolha.</p>
            </header>

            <article class="menu menu--quick" aria-label="Versão pedido rápido">
                <header class="restaurant">
                    <span class="restaurant__monogram" aria-hidden="true">C</span>
                    <div><h3>Casa do Almoço</h3><p>Entrega a partir das 11h</p></div>
                </header>

                <div class="search" aria-hidden="true">Buscar no cardápio</div>
                <ul class="chips" aria-label="Categorias do cardápio">
                    <li class="selected">Pratos</li><li>Marmitas</li><li>Bebidas</li>
                </ul>

                <section class="offerings" aria-labelledby="quick-title">
                    <h4 id="quick-title">Pratos feitos</h4>
                    <ListProducts item={products} />
                </section>
                <footer class="order" aria-label="Exemplo de resumo do pedido">
                    <span>Ver pedido <span aria-hidden="true">·</span> 1 item</span><strong>R$ 24,90</strong>
                </footer>
            </article>
        </section>
    )
}