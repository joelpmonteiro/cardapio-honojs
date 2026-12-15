import { Hono } from 'hono'
import { HomeContent } from "./web/app"
const app = new Hono()

app.get('/', (c) => {
  return c.html(
    <HomeContent>
      <span>joel</span>
    </HomeContent>
  )
})

export default app
