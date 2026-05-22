/* import { Link } from "react-router-dom" */
import { useContext } from "react"
import GlobalContext from "../contexts/GlobalContext"

export default function CharacterCard({character, children}){

    const {favourites, setFavourites, isFavourites, addFavourite, toggleFavourite}=useContext(GlobalContext)

   

    return(
        <div className="card">
                <img src={character.image} className="card-img-top" alt={character.name} />
                <div className="card-body">
                  <h5 className="card-title">{character.name}</h5>
                  <i className={`bi bi-heart${isFavourites(character.id) ? '-fill': ''}`} onClick={()=> toggleFavourite(character.id)}></i>
                  <p className="card-text">{character.species}</p>

                  {/* <Link to={`/characters/${character.id}`}>View More</Link> */}
                  {children}
                </div>
        </div>
    )
}