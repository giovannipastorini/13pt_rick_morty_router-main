import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"
import CharacterCard from "../components/CharacterCard";


export default function CharacterPage() {
  const { id } = useParams();
  console.log(id);
  const api_url = `https://rickandmortyapi.com/api/character/${id}`;
  const [character, setCharacter] = useState({});
  const navigate = useNavigate();


  useEffect(() => {
    fetch(api_url)
      .then(res => res.json())
      .then(data => {

        console.log(data);
        if(data.error){
          console.log('Take the user back');
          navigate('/not-found');
          return;
        }
        
        setCharacter(data)
      })
      .catch(err => {
        console.error(err)
        console.log('Take the user back');
        navigate('/not-found');
      });
  }, [navigate, id])


  return (
    <>
      {/* <div className="card col-5 mx-auto my-5">
        <img src={character?.image} className="card-img-top" alt={character?.name} />
        <div className="card-body">
          <h5 className="card-title">{character?.name}</h5>
          <p className="card-text">{character?.species}</p>
        </div>
      </div> */}
      <div className="col-4 mx-auto my-5">
        <CharacterCard character={character}/>
      </div>
    
    </>
    )

}