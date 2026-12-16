import { html } from "hono/html"
import type { ISitePropsData } from "./type"

export const LayoutWeb = (props: ISitePropsData) => {
    return html`
        <!DOCTYPE html>
        <html lang="pt-BR">
            <head prefix="og: https://ogp.me/ns#">
                <meta charset="UTF-8">

                <meta name="viewport"
                    content="width=device-width, initial-scale=1.0">

                <title>${props.title}</title>

                <meta name="description"
                    content="${props.description}">

                <meta property="og:type" content="article">
                <meta property="og:title" content="${props.title}">
                <meta property="og:image" content="${props.image}">

                <link rel="stylesheet" href="/css/styles.css">

            </head>

            <body>
                ${props.children}
                ${props.includeCatalogScript === false ? "" : html`<script src="/catalog.js" defer></script>`}
            </body>
        </html>
    `
}