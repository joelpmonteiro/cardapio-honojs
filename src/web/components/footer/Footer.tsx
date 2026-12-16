import type { FC } from "hono/jsx"

export const Footer: FC = () => (
    <footer class="bottom-nav">
        <nav class="bottom-nav__inner" aria-label="Navegação principal">
            <a class="bottom-nav__item" href="#home" aria-current="page">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m3.5 10 8.5-7 8.5 7v10.5h-6v-6h-5v6h-6z" />
                </svg>
                <span>Cardápio</span>
            </a>
            <a class="bottom-nav__brand" href="#home" aria-label="Casa do Almoço, início">
                <img src="/img/logo-casa-do-almoco.svg" width="44" height="44" alt="" />
            </a>
            <button class="bottom-nav__item" type="button" data-history-open aria-controls="history-dialog">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4.5 8.5A8 8 0 1 1 4 14M4 4.5v4h4m4-1v5l3.5 2" />
                </svg>
                <span>Histórico</span>
            </button>
        </nav>

        <dialog class="history-dialog" id="history-dialog" data-history-dialog aria-labelledby="history-title">
            <div class="history-dialog__content">
                <header class="history-dialog__header">
                    <h2 id="history-title">Pedidos salvos</h2>
                    <button class="icon-button" type="button" data-history-close aria-label="Fechar histórico">×</button>
                </header>
                <p class="history-empty" data-history-empty>Seus pedidos salvos neste dispositivo aparecerão aqui.</p>
                <ol class="history-list" data-history-list></ol>
                <p class="history-status" data-history-status role="status" aria-live="polite"></p>
                <button class="cart-continue" type="button" data-history-close>Voltar ao cardápio</button>
            </div>
        </dialog>
    </footer>
)