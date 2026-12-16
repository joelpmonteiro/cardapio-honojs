import type { FC } from "hono/jsx"
import { LayoutContent } from "../../app"

export type DashboardSection = "products" | "orders" | "settings"

export const DashboardLayout: FC<{
    title: string
    active: DashboardSection
    children: any
}> = (props) => (
    <LayoutContent
        title={`${props.title} | Painel Casa do Almoço`}
        description="Painel administrativo da Casa do Almoço."
        image="/img/prato-dia.webp"
        includeCatalogScript={false}
    >
        <div class="dashboard-shell">
            <aside class="dashboard-sidebar" aria-label="Navegação do painel">
                <a class="dashboard-brand" href="/admin">
                    <span class="dashboard-brand__mark" aria-hidden="true">CA</span>
                    <span>Casa do Almoço</span>
                </a>

                <p class="dashboard-sidebar__label">GERENCIAR</p>
                <nav class="dashboard-sidebar__nav">
                    <a
                        class={`dashboard-nav-link ${props.active === "products" ? "dashboard-nav-link--active" : ""}`}
                        href="/admin/products"
                        aria-current={props.active === "products" ? "page" : undefined}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="4" y="4" width="6" height="6" rx="1" />
                            <rect x="14" y="4" width="6" height="6" rx="1" />
                            <rect x="4" y="14" width="6" height="6" rx="1" />
                            <rect x="14" y="14" width="6" height="6" rx="1" />
                        </svg>
                        <span>Produtos</span>
                    </a>
                    <a
                        class={`dashboard-nav-link ${props.active === "orders" ? "dashboard-nav-link--active" : ""}`}
                        href="/admin/orders"
                        aria-current={props.active === "orders" ? "page" : undefined}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 7h16v13H4zM8 7V5h8v2M4 11h16" />
                        </svg>
                        <span>Pedidos</span>
                    </a>
                    <a
                        class={`dashboard-nav-link ${props.active === "settings" ? "dashboard-nav-link--active" : ""}`}
                        href="/admin/settings"
                        aria-current={props.active === "settings" ? "page" : undefined}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="3" />
                            <path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.7-.7a8 8 0 0 1-1.6.9l-.3 1.8h-3l-.3-1.8a8 8 0 0 1-1.6-.9l-1.7.7-1.5-2.6 1.4-1.1a7 7 0 0 1 0-1.9l-1.4-1.1 1.5-2.6 1.7.7a8 8 0 0 1 1.6-.9l.3-1.8h3l.3 1.8a8 8 0 0 1 1.6.9l1.7-.7 1.5 2.6-1.4 1.1a7 7 0 0 1 0 1.8Z" />
                        </svg>
                        <span>Configurações</span>
                    </a>
                </nav>

                <a class="dashboard-store-link" href="/">
                    <span aria-hidden="true">←</span>
                    <span>Voltar ao cardápio</span>
                </a>
            </aside>

            <div class="dashboard-workspace">
                <header class="dashboard-topbar">
                    <p>Área de gestão <span aria-hidden="true">/</span> {props.title}</p>
                    <span class="dashboard-profile">
                        <span class="dashboard-profile__avatar" aria-hidden="true">CA</span>
                        <span>Casa do Almoço</span>
                    </span>
                </header>
                <main class="dashboard-content">{props.children}</main>
            </div>
        </div>
    </LayoutContent>
)
