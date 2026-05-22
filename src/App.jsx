import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"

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

  const [characters, setCharacters] = useState([]);
  function fetchCharacters(url){

    fetch(url)
    .then(res => res.json())
    .then(data => setCharacters(data.results))
    .catch(err => console.error(err));
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route Component={GuestsLayout}>
            {/* <Route path="/" Component={HomePage} characters={characters} setCharacters={setCharacters} /> */}
            <Route path="/" element={<HomePage characters={characters} fetchCharacters={fetchCharacters} />} />
            <Route path="/characters/:id" Component={CharacterPage} />
            {/* <Route path="/about" Component={AboutPage} /> */}
            <Route path="/about" element={ <AboutPage characters={characters} />} />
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
