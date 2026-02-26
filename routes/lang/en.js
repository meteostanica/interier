import { Elysia } from 'elysia'

import mainRoutes from '../include/main'

export default new Elysia({ prefix: "/en" })
  .use(mainRoutes("en"))