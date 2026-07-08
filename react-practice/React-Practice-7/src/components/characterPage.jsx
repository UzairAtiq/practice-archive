import React,{ useEffect,useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Buttons from "./counterButton";
import CharacterCard from "./CharacterCard";

const BASE_URL = "https://dragonball-api.com/api";

const CharacterPage = () => {
  const [characterData, setCharacterData] = useState([]);
  const [linkData, setLinkData] = useState([]);
  const [searchParams,setSearchParams] = useSearchParams();
  const count = parseInt(searchParams.get("page") || 1);
  const endpoint = `${BASE_URL}/characters?page=${count}&limit=10`;
  // console.log(endpoint);
  const fucntionTOFetch = async () => {
    const response = await fetch(endpoint);
    const data = await response.json();
    console.log(data);
    setCharacterData(data.items);
    setLinkData(data.links);
  };
  useEffect(() => {
    fucntionTOFetch();
  }, [count]);
  return ( 
<div>
      {characterData.map((item) => {
         console.log(item);
        return <CharacterCard key={item.id} character={item} />
})}              
      <Buttons setCount={(newCount) => setSearchParams({page:newCount})} count={count} />  {/* Check this how does the value of new count come */}
        {console.log(count)}
    </div>
   );
}
 
export default CharacterPage;