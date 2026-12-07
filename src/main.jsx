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
import MojeUlubione from './Files/MojeUlubione.jsx'
import InspiracjeUlubione from './Files/InspiracjeUlubione.jsx'
import PolaczUbrania from './Files/PolaczUbrania.jsx'
import Error from './Files/Error.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    errorElement: <Error />,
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
          path: "/szafa/mysle",
          element: <Mysle zrodlo="szafa" key="szafa"/>
      },
      {
          path: "/znajdz_polaczenie/mysle",
          element: <Mysle zrodlo="kolory" key="kolory"/>
      },
      {
        path: "/inspiracje",
        element: <Inspiracje/>
      },
      {
        path: "/polaczenia_kolorystyczne",
        element: <PoloczeniaKolorystyczne/>
      },
      {
        path: "/znajdz_polaczenie",
        element: <PolaczUbrania/>
      },
      {
        path: "/ulubione/moje_ulubione",
        element: <MojeUlubione/>
      },
      {
        path: "/ulubione/inspiracje_ulubione",
        element: <InspiracjeUlubione/>
      }
    ]
  }
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
