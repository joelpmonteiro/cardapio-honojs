import type { FC } from "hono/jsx"
import { LayoutContent } from "../app"
import type { ISitePropsData } from "../layout/type"
import { ArticleContent } from "../components/content/Article"

export const HomeWeb: FC<ISitePropsData> = (props) => {
    return (
        <LayoutContent
            {...props}
            title={props.title ?? "Casa do Almoço | Cardápio"}
            description={props.description ?? "Confira o cardápio da Casa do Almoço e monte seu pedido."}
            image={props.image ?? "/img/prato-dia.webp"}
        >
            <main class="board">
                <ArticleContent />
            </main>
        </LayoutContent>
    )
}