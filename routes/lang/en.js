import { Elysia } from 'elysia'

import mainRoutes from '../include/main'

import lang from "../../lang/en"

export default new Elysia({ prefix: "/en" })
  .use(mainRoutes("en", lang))