import type { FC } from "hono/jsx";
import type { ISection } from "./section.model";



export const Section: FC<{ children: any, className: string }> = (props) => (
    <section class={props.className}>{props.children}</section>
);