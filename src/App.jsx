import { BrowserRouter, Routes, Route } from "react-router-dom"
import GuestsLayout from "./layouts/GuestsLayout"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import DocsPage from "./pages/DocsPage"
import CharacterPage from "./pages/CharacterPage"
import NotFound from "./pages/NotFound"
import AdminLayout from "./layouts/AdminLayout"
import AdminHomePage from "./pages/AdminHomePage"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route Component={GuestsLayout}>
            <Route path="/" Component={HomePage} />
            <Route path="/characters/:id" Component={CharacterPage} />
            <Route path="/about" Component={AboutPage} />
            <Route path="/contact" Component={ContactPage} />
            <Route path="/docs" Component={DocsPage} />
            <Route path="*" element={<NotFound />} />
          </Route>



        <Route Component={AdminLayout}>
            <Route path="/admin" Component={AdminHomePage} />
        </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
