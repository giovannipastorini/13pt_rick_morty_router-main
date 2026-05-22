import { Link } from "react-router-dom"

export default function CharacterCard({character}){

    return(
        <div className="card">
            <img src={character.image} className="card-img-top" alt={character.name} />
            <div className="card-body">
                <h5 className="card-title">{character.name}</h5>
                <p className="card-text">{character.species}</p>
                <Link to={`/characters/${character.id}`}>View More</Link>
            </div>
        </div>
    )
}