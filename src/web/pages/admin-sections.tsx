import type { FC } from "hono/jsx"
import { DashboardLayout } from "../components/admin/DashboardLayout"
import type { products } from "../components/products/ListProduct.model"

export const ProductFormWeb: FC<{ product?: products }> = ({ product }) => {
    const editing = Boolean(product)
    const action = product ? `/admin/products/${product.id}` : "/admin/products"

    return (
        <DashboardLayout title={editing ? "Editar produto" : "Novo produto"} active="products">
            <div class="dashboard-page-heading">
                <h1>{editing ? "Editar produto" : "Novo produto"}</h1>
                <a class="dashboard-button" href="/admin/products">Voltar aos produtos</a>
            </div>
            <p class="dashboard-prototype-note">O formulário está ligado a uma rota de criação/edição em stub.</p>

            {product && (
                <section class="dashboard-form-panel dashboard-image-panel" aria-labelledby="product-image-title">
                    <div class="dashboard-image-preview">
                        <img src={product.image} width={88} height={88} alt={`Imagem atual de ${product.title}`} />
                        <div>
                            <h2 id="product-image-title">Imagem do produto</h2>
                            <p>Envie uma imagem para substituir a atual.</p>
                        </div>
                    </div>
                    <form class="dashboard-inline-form" action={`/admin/products/${product.id}/image`} method="post" enctype="multipart/form-data">
                        <label class="dashboard-field">
                            Selecionar imagem
                            <input type="file" name="image" accept="image/*" required />
                        </label>
                        <button class="dashboard-button dashboard-button--primary" type="submit">Enviar imagem</button>
                    </form>
                </section>
            )}

            <form class="dashboard-form-panel dashboard-form" action={action} method="post" enctype="multipart/form-data">
                <div class="dashboard-form-grid">
                    <label class="dashboard-field">
                        Nome do produto
                        <input type="text" name="title" value={product?.title ?? ""} maxlength={100} required />
                    </label>
                    <label class="dashboard-field">
                        Categoria
                        <select name="category" value={product?.category ?? "pratos"} required>
                            <option value="pratos">Pratos</option>
                            <option value="marmitas">Marmitas</option>
                        </select>
                    </label>
                    <label class="dashboard-field">
                        Preço
                        <span class="dashboard-price-input">
                            <span aria-hidden="true">R$</span>
                            <input type="number" name="price" value={product ? (product.priceCents / 100).toFixed(2) : ""} min="0" step="0.01" required />
                        </span>
                    </label>
                    <label class="dashboard-field">
                        Status
                        <select name="active" value="true">
                            <option value="true">Disponível</option>
                            <option value="false">Indisponível</option>
                        </select>
                    </label>
                </div>
                <label class="dashboard-field">
                    Descrição
                    <textarea name="description" rows={3} maxlength={240} required>{product?.description ?? ""}</textarea>
                </label>
                {!product && (
                    <label class="dashboard-field">
                        Imagem do produto
                        <input type="file" name="image" accept="image/*" required />
                    </label>
                )}
                <div class="dashboard-form-actions">
                    <a class="dashboard-button" href="/admin/products">Cancelar</a>
                    <button class="dashboard-button dashboard-button--primary" type="submit">
                        {editing ? "Salvar alterações" : "Criar produto"}
                    </button>
                </div>
            </form>

            {product && (
                <form class="dashboard-delete-form" action={`/admin/products/${product.id}/delete`} method="post">
                    <div>
                        <h2>Remover produto</h2>
                        <p>A remoção ainda não está conectada.</p>
                    </div>
                    <button class="dashboard-delete-button" type="submit">Remover</button>
                </form>
            )}
        </DashboardLayout>
    )
}

export const OrdersWeb: FC = () => (
    <DashboardLayout title="Pedidos" active="orders">
        <div class="dashboard-page-heading">
            <h1>Pedidos</h1>
        </div>
        <section class="dashboard-product-panel dashboard-empty-panel" aria-labelledby="orders-title">
            <header class="dashboard-product-panel__header">
                <h2 id="orders-title">Pedidos recentes</h2>
            </header>
            <p>O recebimento e a gestão de pedidos ainda não estão conectados.</p>
        </section>
    </DashboardLayout>
)

export const SettingsWeb: FC = () => (
    <DashboardLayout title="Configurações" active="settings">
        <div class="dashboard-page-heading">
            <h1>Configurações</h1>
        </div>
        <p class="dashboard-prototype-note">A rota de atualização está preparada; os dados ainda não são persistidos.</p>
        <form class="dashboard-form-panel dashboard-form" action="/admin/settings" method="post">
            <div class="dashboard-form-grid">
                <label class="dashboard-field">
                    Nome do restaurante
                    <input type="text" name="name" value="Casa do Almoço" required />
                </label>
                <label class="dashboard-field">
                    Telefone
                    <input type="tel" name="phone" placeholder="(00) 00000-0000" />
                </label>
                <label class="dashboard-field">
                    Início das entregas
                    <input type="time" name="deliveryStart" value="11:00" required />
                </label>
                <label class="dashboard-field">
                    Taxa de entrega
                    <span class="dashboard-price-input">
                        <span aria-hidden="true">R$</span>
                        <input type="number" name="deliveryFee" min="0" step="0.01" value="0.00" required />
                    </span>
                </label>
            </div>
            <div class="dashboard-form-actions">
                <button class="dashboard-button dashboard-button--primary" type="submit">Salvar configurações</button>
            </div>
        </form>
    </DashboardLayout>
)
