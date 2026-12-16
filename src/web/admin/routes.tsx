import { Hono, type Context } from "hono"
import { DashboardWeb } from "../pages/dashboard"
import { OrdersWeb, ProductFormWeb, SettingsWeb } from "../pages/admin-sections"
import { catalogProducts, featuredProduct } from "../components/products/products"

const admin = new Hono()
const knownProducts = [featuredProduct, ...catalogProducts]

function notImplemented(c: Context, operation: string) {
    return c.json({
        error: "not_implemented",
        message: `${operation} ainda não foi implementado.`,
    }, 501)
}

export function createProduct(c: Context) {
    return notImplemented(c, "A criação de produtos")
}

export function updateProduct(c: Context) {
    return notImplemented(c, "A atualização de produtos")
}

export function deleteProduct(c: Context) {
    return notImplemented(c, "A remoção de produtos")
}

export function uploadProductImage(c: Context) {
    return notImplemented(c, "O envio de imagens")
}

export function updateOrderStatus(c: Context) {
    return notImplemented(c, "A atualização do status do pedido")
}

export function updateRestaurantSettings(c: Context) {
    return notImplemented(c, "A atualização das configurações do restaurante")
}

admin.get("/", (c) => c.html(<DashboardWeb />))
admin.get("/products", (c) => c.html(<DashboardWeb />))
admin.get("/products/new", (c) => c.html(<ProductFormWeb />))
admin.get("/products/:id/edit", (c) => {
    const product = knownProducts.find((item) => item.id === c.req.param("id"))
    if (!product) return c.text("Produto não encontrado.", 404)
    return c.html(<ProductFormWeb product={product} />)
})
admin.post("/products", createProduct)
admin.post("/products/:id", updateProduct)
admin.post("/products/:id/delete", deleteProduct)
admin.post("/products/:id/image", uploadProductImage)
admin.get("/orders", (c) => c.html(<OrdersWeb />))
admin.post("/orders/:id/status", updateOrderStatus)
admin.get("/settings", (c) => c.html(<SettingsWeb />))
admin.post("/settings", updateRestaurantSettings)

export default admin
