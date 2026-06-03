import { createBrowserRouter,RouterProvider } from "react-router-dom" 
import Home from "./pages/Home"
import Page2 from "./pages/Page2"
import NotFound from "./pages/NotFound"
import Navbar from "./components/Navbar"
const router = createBrowserRouter([
  {
    path: "/",
    element:<>
    <Navbar/>
    <Home/>
    </>
  },
  {
    path:"/page2",
    element:<>
    <Navbar/>
    <Page2/>
    </>
  },
  {
    path:"*",
    element:<NotFound/>
  }
])
function App() {
  return (
      <>
      <RouterProvider router={router} />
      </>
  )
}
export default App
