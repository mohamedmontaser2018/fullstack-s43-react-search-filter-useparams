import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App'
import ProductPage from './Products/ProductPage'
import DetailsPage from './Details/DetailsPage'

const ahmed = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/product', element: <ProductPage /> },
  // :sayed is a URL parameter → read it with useParams()
  { path: '/details/:sayed', element: <DetailsPage /> },
])

ReactDOM.createRoot(document.getElementById('root')).render(<RouterProvider router={ahmed} />)
