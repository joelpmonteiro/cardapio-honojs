import type { FC } from "hono/jsx"
import { DashboardLayout } from "../components/admin/DashboardLayout"
import { catalogProducts, featuredProduct } from "../components/products/products"

const dashboardProducts = [featuredProduct, ...catalogProducts]

const formatCurrency = (priceCents: number) => new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
}).format(priceCents / 100)

export const DashboardWeb: FC = () => (
    <DashboardLayout title="Produtos" active="products">
        <div class="dashboard-page-heading">
            <h1>Produtos</h1>
            <a class="dashboard-button dashboard-button--primary" href="/admin/products/new">
                <span aria-hidden="true">+</span>
                Adicionar produto
            </a>
        </div>

        <p class="dashboard-prototype-note">As telas e rotas estão preparadas; as alterações ainda não são persistidas.</p>

        <section class="dashboard-metrics" aria-label="Resumo do cardápio">
            <article class="dashboard-metric">
                <span>Produtos no cardápio</span>
                <strong>{dashboardProducts.length}</strong>
            </article>
            <article class="dashboard-metric">
                <span>Categorias</span>
                <strong>2</strong>
            </article>
            <article class="dashboard-metric">
                <span>Disponíveis</span>
                <strong>{dashboardProducts.length}</strong>
            </article>
        </section>

        <section class="dashboard-product-panel" aria-labelledby="dashboard-products-title">
            <header class="dashboard-product-panel__header">
                <h2 id="dashboard-products-title">Todos os produtos</h2>
                <span>{dashboardProducts.length} itens</span>
            </header>

            <div class="dashboard-product-toolbar">
                <label class="dashboard-search">
                    <span class="visually-hidden">Buscar produtos</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m15.5 15.5 4 4" />
                    </svg>
                    <input type="search" placeholder="Buscar produto" disabled />
                </label>
                <div class="dashboard-filters" aria-label="Filtrar produtos">
                    <button class="dashboard-filter dashboard-filter--active" type="button" disabled>Todos</button>
                    <button class="dashboard-filter" type="button" disabled>Pratos</button>
                    <button class="dashboard-filter" type="button" disabled>Marmitas</button>
                </div>
            </div>

            <div class="dashboard-table-wrap">
                <table class="dashboard-table">
                    <thead>
                        <tr>
                            <th scope="col">Produto</th>
                            <th scope="col">Categoria</th>
                            <th scope="col">Preço</th>
                            <th scope="col">Status</th>
                            <th scope="col"><span class="visually-hidden">Ações</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {dashboardProducts.map((product) => (
                            <tr key={product.id}>
                                <td>
                                    <div class="dashboard-product">
                                        <img src={product.image} width={48} height={48} alt="" />
                                        <span>
                                            <strong>{product.title}</strong>
                                            {product.id === featuredProduct.id && <small>Prato do dia</small>}
                                        </span>
                                    </div>
                                </td>
                                <td>{product.category === "marmitas" ? "Marmitas" : "Pratos"}</td>
                                <td class="dashboard-product-price">{formatCurrency(product.priceCents)}</td>
                                <td>
                                    <span class="dashboard-status">
                                        <span aria-hidden="true"></span>
                                        Disponível
                                    </span>
                                </td>
                                <td>
                                    <a class="dashboard-edit-button" href={`/admin/products/${product.id}/edit`}>
                                        Editar
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    </DashboardLayout>
)
