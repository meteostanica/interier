import { Elysia } from 'elysia'

import mainRoutes from '../include/main'

import lang from "../../lang/sk"

export default new Elysia()
  .use(mainRoutes("sk", lang))