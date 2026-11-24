import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Szafa from './Files/Szafa.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Ulubione from './Files/Ulubione.jsx'
import Mysle from './Files/Mysle.jsx'
import Inspiracje from './Files/Inspiracje.jsx'
import PoloczeniaKolorystyczne from './Files/PoloczeniaKolorystyczne.jsx'
import Layout from './Components/Layout.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
    {
      index: true,
      element: <Szafa/>
    },
    {
        path: "ulubione",
        element: <Ulubione/>
      },
      {
        path: "/mysle",
        element: <Mysle/>
      },
      {
        path: "/inspiracje",
        element: <Inspiracje/>
      },
      {
        path: "/polaczenia_kolorystyczne",
        element: <PoloczeniaKolorystyczne/>
      }
    ]
  }
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
