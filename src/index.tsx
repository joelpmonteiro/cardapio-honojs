import { Hono } from 'hono'
import { HomeContent } from "./web/app"
import admin from "./web/admin/routes"
const app = new Hono()

app.get('/', (c) => {
  return c.html(
    <HomeContent/>
  )
})

app.route('/admin', admin)

export default app
