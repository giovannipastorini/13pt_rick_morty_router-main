import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {

  const api_url = 'https://rickandmortyapi.com/api/character';
  const [characters, setCharacters] = useState([]);


  function fetchCharacters(url){

    fetch(url)
    .then(res => res.json())
    .then(data => setCharacters(data.results))
    .catch(err => console.error(err));
  }

  useEffect(() => {
    fetchCharacters(api_url);
  }, [])


  return (
    <>
      <div className="p-5 mb-4 bg-light">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Rick & Morty</h1>
          <p className="col-md-8 fs-4">
            Rick and Morty is an American adult animated science fiction sitcom created by Justin Roiland and Dan Harmon for Cartoon Network's late-night programming block, Adult Swim. The series follows the misadventures of cynical mad scientist Rick Sanchez and his good-hearted but fretful grandson Morty Smith, who split their time between domestic life and interdimensional adventures.
          </p>
        
        </div>
      </div>

      <div className="container">
        <div className="row row-cols-1 row-cols-md-3  row-cols-lg-4 g-4">
          {characters.map(character => (
            <div className="col" key={character.id}>
              <div className="card">
                <img src={character.image} className="card-img-top" alt={character.name} />
                <div className="card-body">
                  <h5 className="card-title">{character.name}</h5>
                  <p className="card-text">{character.species}</p>

                  <Link to={`/characters/${character.id}`}>View More</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </>
  )
}