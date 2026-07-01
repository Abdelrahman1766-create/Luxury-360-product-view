import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AboutPage } from './pages/AboutPage'
import { ComparisonPage } from './pages/ComparisonPage'
import { GalleryPage } from './pages/GalleryPage'
import { LandingPage } from './pages/LandingPage'
import { ProductDetailsPage } from './pages/ProductDetailsPage'
import { ShowcasePage } from './pages/ShowcasePage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'product/:id', element: <ProductDetailsPage /> },
      { path: 'showcase', element: <ShowcasePage /> },
      { path: 'compare', element: <ComparisonPage /> },
      { path: 'about', element: <AboutPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
