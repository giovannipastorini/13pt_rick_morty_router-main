import CharactersList from "../components/CharactersList";

export default function AboutPage({characters}) {


  return (
    <>
      <h1>AboutPage</h1>

      <CharactersList characters={characters}/>
    </>
  )
}