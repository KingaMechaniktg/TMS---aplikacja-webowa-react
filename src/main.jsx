import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { lazy } from "react";
import Layout from "./Components/Layout.jsx";
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import Error from './Files/Error.jsx'
const EdytujUbranie = lazy(() => import("./Files/EdytujUbranie.jsx"));
const Szafa = lazy(() => import("./Files/Szafa.jsx"));
const Mysle = lazy(() => import("./Files/Mysle.jsx"));
const Inspiracje = lazy(() => import("./Files/Inspiracje.jsx"));
const PoloczeniaKolorystyczne = lazy(() => import("./Files/PoloczeniaKolorystyczne.jsx"));
const MojeUlubione = lazy(() => import("./Files/MojeUlubione.jsx"));
const InspiracjeUlubione = lazy(() => import("./Files/InspiracjeUlubione.jsx"));
const PolaczUbrania = lazy(() => import("./Files/PolaczUbrania.jsx"));
const FiltrowanieSzafy = lazy(() => import("./Files/FiltrowanieSzafy.jsx"));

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
        element: <Navigate to="/ulubione/moje_ulubione" replace />
      },
      {
          path: "/szafa/mysle",
          element: <Mysle zrodlo="szafa" key="szafa"/>
      },
      {
          path: "/szafa/filtry",
          element: <FiltrowanieSzafy/>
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
      },
      {
          path: "/szafa/edytuj/:id",
          element: <EdytujUbranie/>
      }
    ]
  }
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
