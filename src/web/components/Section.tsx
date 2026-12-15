import type { FC } from "hono/jsx";
import type { ISection } from "./section.model";



export const Section = (props:ISection) => (
    <section>${props.content}</section>
);