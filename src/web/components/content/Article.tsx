import type { FC } from "hono/jsx"

export const ArticleContent: FC = () => (
    <article class="menu menu--editorial" aria-label="Versão comida de casa">
        <header class="restaurant">
            <span class="restaurant__monogram" aria-hidden="true">C</span>
            <div><h3>Casa do Almoço</h3><p>Entrega a partir das 11h</p></div>
        </header>

        <section class="featured" aria-labelledby="featured-title">
            <div class="featured__copy">
                <p class="badge">Prato do dia</p>
                <h4 id="featured-title">Frango<br/>grelhado</h4>
                <p>Arroz, feijão e salada</p>
                <div class="featured__price">
                    <strong>R$ 24,90</strong>
                    <span class="add-featured" aria-hidden="true">Adicionar</span>
                </div>
            </div>
            <img class="featured__image" src="img/prato-dia.webp" width="208" height="213" alt="Ilustração de um prato com frango, arroz, feijão e salada" />
        </section>

        <ul class="chips" aria-label="Categorias do cardápio">
            <li class="selected">Pratos</li><li>Marmitas</li><li>Bebidas</li>
        </ul>
        <section class="offerings" aria-labelledby="popular-title">
            <h4 id="popular-title">Mais pedidos</h4>
            <ul class="products">
                <li class="product product--image-first">
                    <img src="img/bife.webp" width="80" height="76" alt=""/>
                        <div class="product__copy"><h5>Bife acebolado</h5><strong>R$ 29,90</strong></div>
                        <span class="add" aria-hidden="true">+</span>
                </li>
            </ul>
        </section>
        <footer class="order" aria-label="Exemplo de resumo do pedido">
            <span>Ver pedido <span aria-hidden="true">·</span> 1 item</span><strong>R$ 24,90</strong>
        </footer>
    </article>
)