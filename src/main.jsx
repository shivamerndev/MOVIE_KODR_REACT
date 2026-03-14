import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import store from './redux/store.js'
import { Provider } from 'react-redux'
import AllRoutes from './routes/AllRoutes.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={AllRoutes()} />
  </Provider>,
)
