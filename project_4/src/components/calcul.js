import { useParams, useSearchParams } from "react-router-dom";


export default function Calcul(){


    const { op } = useParams();

    const [searchParams ] = useSearchParams();


    const val1=searchParams.get("val1") ;
    const val2 = searchParams.get("val2") ;  

    const signeOpr = {
        plus: '+',
        moins: '-',
        fois: '*',
        div: '/'
    };

    const operation = `${val1} ${signeOpr[op]} ${val2}`;
    console.log(operation);
    const result = eval(`${val1} ${signeOpr[op]} ${val2}`);

    return (
        <div>
            <h2>calcul</h2>
            <p> {val1} {signeOpr[op]} {val2} = {result}</p>
        </div>
    );
}