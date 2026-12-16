import type { FC } from "hono/jsx"
import type { products } from "./ListProduct.model"

export const ListProducts: FC<{ item: products[] }> = (props) => {
    return (
        <ul class="products">
            {props.item.map((v, i) => (
                <li
                    key={v.id ?? i}
                    class="product"
                    data-product-card
                    data-product-id={v.id ?? `item-${i}`}
                    data-category={v.category ?? "pratos"}
                    data-search-text={`${v.title} ${v.description}`}
                >
                    <div class="product__copy">
                        <h5>{v.title}</h5>
                        <p>{v.description}</p>
                        <strong>
                            {
                                new Intl.NumberFormat('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL',
                                }).format(v.priceCents/100)
                            }
                        </strong>
                    </div>
                    <img src={v.image} width={v.tamanho.w} height={v.tamanho.h} alt="" />
                    <button
                        class="add"
                        type="button"
                        data-add-product={v.id ?? `item-${i}`}
                        data-product-name={v.title}
                        data-product-price={v.priceCents}
                        aria-label={`Adicionar ${v.title} ao pedido`}
                    >
                        +
                    </button>
                </li>
            ))}
        </ul>
    )
}