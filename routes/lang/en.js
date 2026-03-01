import { Elysia } from 'elysia'

import mainRoutes from '../include/main'
import historyRoutes from '../include/history'

import lang from "../../lang/en"

export default new Elysia({ prefix: "/en" })
  .use(mainRoutes("en", lang))
  .use(historyRoutes("en", lang))