import { createHashHistory, createRouter, createRootRoute, createRoute } from '@tanstack/react-router'
import Root from './routes/__root'
import Index from './routes/index'

const rootRoute = createRootRoute({ component: Root })
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Index })

const routeTree = rootRoute.addChildren([indexRoute])
const hashHistory = createHashHistory()

export const router = createRouter({ routeTree, history: hashHistory })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
