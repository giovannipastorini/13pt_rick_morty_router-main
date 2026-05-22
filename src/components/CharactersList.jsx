import { Link } from "react-router-dom"
import CharacterCard from "./CharacterCard"

export default function CharactersList({characters}){

    return(
        <div className="container">
        <div className="row row-cols-1 row-cols-md-3  row-cols-lg-4 g-4">
          {characters.map(character => (
            <div className="col" key={character.id}>
                <CharacterCard character={character}>
                    <Link to={`/characters/${character.id}`}>View More</Link>
                </CharacterCard>
            </div>
          ))}
        </div>
      </div>
    )
}