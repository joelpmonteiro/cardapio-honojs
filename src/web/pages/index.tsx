import type { FC } from "hono/jsx"
import { LayoutContent } from "../app"
import type { ISitePropsData } from "../layout/type"
import { HeadersWeb } from "../layout/header/header.web"
import { Section } from "../components/Section"
import { HeaderContent } from "../components/HeaderContent"

export const HomeWeb: FC<ISitePropsData> = (props) => {
    return (
        <LayoutContent {...props}>
            <main class={'board'}>
                <HeadersWeb />

                <Section {...({ children: <HeaderContent /> } as any)} >
                </Section>
            </main>
        </LayoutContent>
    )
}