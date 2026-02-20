import useSWR from "swr";
import RickAndMorty from "./components/RickAndMorty.tsx";

export default function App() {

    // const[data, setData]=useState([]);
    //
    // useEffect(()=>{
    //     async function fetchData(){
    //         const res=await fetch("https://rickandmortyapi.com/api/character");
    //         const {results}=await res.json();
    //         setData(results);
    //         console.log(results);
    //     }
    //     fetchData()
    //         .then(()=>console.log("everything is good"))
    //         .catch((e)=>console.log("This error occurred: "+ e));
    // },[data.length]);

    const{data, error}=useSWR("https://rickandmortyapi.com/api/character",
        (url)=>fetch(url).then(res=>res.json())
    )
    console.log(data);
    if(!data) return <h2>Loading</h2>
    if(error) return <h2>Something went bad</h2>

  return (
        <RickAndMorty data={data.results} />
  )
}

