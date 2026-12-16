export interface products {
    id?: string,
    category?: string,
    title: string,
    description: string
    priceCents: number,
    image: string,
    tamanho: {
        w: string,
        h: string
    }
}