import type { products } from "./ListProduct.model"

export const featuredProduct: products = {
    id: "frango-grelhado",
    category: "pratos",
    title: "Frango grelhado",
    description: "Arroz, feijão e salada",
    priceCents: 2490,
    image: "/img/prato-dia.webp",
    tamanho: { w: "208", h: "213" },
}

export const catalogProducts: products[] = [
    {
        id: "bife-acebolado",
        category: "pratos",
        title: "Bife acebolado",
        description: "Arroz, feijão e farofa",
        priceCents: 2990,
        image: "/img/bife.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "feijoada",
        category: "pratos",
        title: "Feijoada",
        description: "Couve, arroz e laranja",
        priceCents: 3290,
        image: "/img/feijoada.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "marmita-de-frango",
        category: "marmitas",
        title: "Marmita de frango",
        description: "Frango grelhado, arroz, feijão e salada",
        priceCents: 2690,
        image: "/img/frango.webp",
        tamanho: { w: "80", h: "76" },
    },
    {
        id: "marmita-caseira",
        category: "marmitas",
        title: "Marmita caseira",
        description: "Uma seleção especial do dia",
        priceCents: 2790,
        image: "/img/prato-dia.webp",
        tamanho: { w: "80", h: "76" },
    },
]
