import { Elysia } from 'elysia'

import mainRoutes from '../include/main'
import historyRoutes from '../include/history'

import lang from "../../lang/sk"

export default new Elysia()
  .use(mainRoutes("sk", lang))
  .use(historyRoutes("sk", lang))