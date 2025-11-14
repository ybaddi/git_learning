import { useLocation, useSearchParams } from "react-router-dom";


export default function Address() {

const location = useLocation();
const queryParams = new URLSearchParams(location.search);

const [searchParams, setSearchParams ] = useSearchParams();


    const ville=queryParams.get("ville") ;
    const bd = queryParams.get("bd") ;

    console.log(ville);

    return (
        <div>
        <h2>Address: </h2>
        <ul>
            <li>Ville: {ville}</li>
            <li>Bd : {bd}</li>
        </ul>
        <button onClick={ () => setSearchParams({bd:bd,ville: "rabat"})} > 
            go to rabat 
        </button>
        </div>
    );
}