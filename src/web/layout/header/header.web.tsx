import type { FC } from "hono/jsx";

export const HeadersWeb: FC = () => {
    return (
        <header class="intro">
            <p class="eyebrow">Design de cardápio</p>
            <h1>Duas formas de mostrar o mesmo almoço</h1>
            <p>Conceitos para celular <span aria-hidden="true">/</span> Marca, ilustrações e preços fictícios</p>
        </header>
    )
}