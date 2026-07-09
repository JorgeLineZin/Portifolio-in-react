import { createBrowserRouter } from "react-router-dom"

import { MainLayout } from "@/layouts/MainLayout"
import Home from "@/pages/Home"
import About from "@/pages/About"
import Contacts from "@/pages/Contacts"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/contacts",
        Component: Contacts,
      },
    ],
  },
  //   {
  //     path: "*",
  //   },
])
