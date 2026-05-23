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

import GlobalContext from "./contexts/GlobalContext"



import { useState } from "react"

function App() {

  const [favourites, setFavourites]= useState([]);

  function isFavourites(id){
    //console.log("check if its a favourite character");
    return favourites.includes(id);
  }

  function addFavourite(){
    console.log("add to favourites");
    
  }

  function toggleFavourite(id){
    console.log("toggle favourite", id);   
    
    setFavourites(prev =>{
      if (prev.includes(id)){
        return prev.filter(favId => favId !== id)
      }else{
        return [...prev, id]
      }
    })
  }

  return (
    <>
      <GlobalContext.Provider value={{favourites, setFavourites, isFavourites, addFavourite, toggleFavourite}}>
      {/* <CountProvider> */} 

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
      </GlobalContext.Provider>
      {/* </CountProvider> */}
    </>
  )
}

export default App
