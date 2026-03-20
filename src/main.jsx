import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import store from './redux/store.js'
import { Provider } from 'react-redux'
import AllRoutes from './routes/AllRoutes.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <RouterProvider router={AllRoutes()} />
    </Provider>
  </QueryClientProvider>
)