import { Elysia } from 'elysia'

import mainRoutes from '../include/main'

export default new Elysia()
  .use(mainRoutes("sk"))