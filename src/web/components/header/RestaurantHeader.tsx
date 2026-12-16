import type { FC } from "hono/jsx"

export const RestaurantHeader: FC = () => (
    <header class="site-header">
        <div class="site-header__inner">
            <a class="site-header__brand" href="#home" aria-label="Casa do Almoço, início">
                <img src="/img/logo-casa-do-almoco.svg" width="44" height="44" alt="" aria-hidden="true" />
                <span>
                    <strong>Casa do Almoço</strong>
                    <small>Entrega a partir das 11h</small>
                </span>
            </a>
            <button
                class="hamburger-button"
                type="button"
                data-menu-open
                aria-label="Abrir menu"
                aria-haspopup="dialog"
                aria-controls="main-menu-dialog"
                aria-expanded="false"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
            </button>
        </div>

        <dialog class="menu-dialog" id="main-menu-dialog" data-menu-dialog aria-labelledby="menu-title">
            <div class="menu-dialog__content">
                <header class="menu-dialog__header">
                    <h2 id="menu-title">Menu</h2>
                    <button class="icon-button" type="button" data-menu-close aria-label="Fechar menu">×</button>
                </header>
                <nav class="menu-dialog__nav" aria-label="Opções do menu">
                    <a class="menu-dialog__item" href="#home" data-menu-close>
                        <span class="menu-dialog__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="m3.5 10 8.5-7 8.5 7v10.5h-6v-6h-5v6h-6z" /></svg>
                        </span>
                        <span class="menu-dialog__copy">
                            <strong>Cardápio</strong>
                        </span>
                        <span class="menu-dialog__arrow" aria-hidden="true">→</span>
                    </a>
                    <button class="menu-dialog__item" type="button" data-address-open>
                        <span class="menu-dialog__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
                        </span>
                        <span class="menu-dialog__copy">
                            <strong>Endereço de entrega</strong>
                        </span>
                        <span class="menu-dialog__arrow" aria-hidden="true">→</span>
                    </button>
                    <button class="menu-dialog__item" type="button" data-login-open>
                        <span class="menu-dialog__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.4 3.2-5 7-5s6.3 1.6 7 5" /></svg>
                        </span>
                        <span class="menu-dialog__copy">
                            <strong>Entrar ou criar conta</strong>
                        </span>
                        <span class="menu-dialog__arrow" aria-hidden="true">→</span>
                    </button>
                    <button class="menu-dialog__item" type="button" data-history-open aria-controls="history-dialog">
                        <span class="menu-dialog__icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24"><path d="M4.5 8.5A8 8 0 1 1 4 14M4 4.5v4h4m4-1v5l3.5 2" /></svg>
                        </span>
                        <span class="menu-dialog__copy">
                            <strong>Histórico de pedidos</strong>
                        </span>
                        <span class="menu-dialog__arrow" aria-hidden="true">→</span>
                    </button>
                </nav>
            </div>
        </dialog>

        <dialog class="address-dialog" data-address-dialog aria-labelledby="address-title">
            <div class="address-dialog__content">
                <header class="address-dialog__header">
                    <h2 id="address-title">Endereço de entrega</h2>
                    <button class="icon-button" type="button" data-address-close aria-label="Fechar endereço">×</button>
                </header>
                <form class="address-form" data-address-form>
                    <label>
                        Rua, número, bairro e cidade
                        <input name="street" type="text" autocomplete="street-address" maxlength={200} placeholder="Ex.: Rua das Flores, 123, Centro" required />
                    </label>
                    <label>
                        Complemento ou referência <span>(opcional)</span>
                        <input name="reference" type="text" autocomplete="address-line2" maxlength={120} placeholder="Apartamento, portão, ponto de referência" />
                    </label>
                    <button class="address-form__submit" type="submit">Salvar endereço</button>
                    <button class="address-form__clear" type="button" data-address-clear hidden>Remover endereço salvo</button>
                    <p class="address-form__status" data-address-status role="status" aria-live="polite"></p>
                </form>
            </div>
        </dialog>

        <dialog class="info-dialog" data-login-dialog aria-labelledby="login-title">
            <div class="info-dialog__content">
                <header class="info-dialog__header">
                    <h2 id="login-title">Entrar ou criar conta</h2>
                    <button class="icon-button" type="button" data-login-close aria-label="Fechar acesso à conta">×</button>
                </header>
                <p>O login ainda não está conectado neste protótipo. Por enquanto, endereço e pedidos ficam salvos neste dispositivo.</p>
                <button class="cart-continue" type="button" data-login-close>Voltar ao cardápio</button>
            </div>
        </dialog>
    </header>
)
