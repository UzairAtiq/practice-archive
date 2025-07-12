import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";
import CharImg from "./components/charImag";

const App = () => {
  const [dataAPI, setDataAPI] = useState([]);
  const API_BASE_URL = "https://api.nekosia.cat/api/v1";
  const endpoint = `https://corsproxy.io/?https://api.nekosia.cat/api/v1/images/catgirl`;
  const fetchData = async () => {
    try {
      const request = await fetch(endpoint);
      if (!request.ok) {
        throw new Error(`HTTP error! Status: ${request.status}`);
      }
      const data = await request.json();
      setDataAPI(data.image.compressed.url);
      console.log("Sucess: ", data);
    } catch (error) {
      console.log("Fettch Failed: ", error.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <CharImg image={dataAPI} />
    </div>
  );
};

export default App;
