import { Link, useParams } from "react-router-dom";
import PersonneAdd from "./PersonneAdd";
import { useEffect, useState } from "react";
import axios from 'axios';
import { API_BASE_URL } from '../config';

export default function Personne() {
    const [personnes, setPersonnes] = useState([]);
    //     {id:1, nom:"baddi_1" , prenom: "youssef_1" , age:26},
    //     {id:2, nom:"baddi_2" , prenom: "youssef_2" , age:36},
    //     {id:3, nom:"baddi_3" , prenom: "youssef_3" , age:46},
    //     {id:4, nom:"baddi_4" , prenom: "youssef_4" , age:56},
    // ];

    useEffect(() => {
        // axios({
        //     method: 'GET',
        //     url: 'http://localhost:5555/personnes'
        // }). then(response => console.log(response));

        axios.get('http://localhost:5555/personnes')
            .then(response => {
                console.log(response);
                setPersonnes(response.data);
            }
            );


    }, []);

    const updateList = (data) => {
        setPersonnes([...personnes, data]);
    }

    const deletePersonne = (id) => {
        axios.delete(`${API_BASE_URL}/personnes/${id}`)
            .then(response => {
                console.log(response);
                const newPersonnes = personnes.filter((p) => p.id !== id);
                setPersonnes(newPersonnes);
            }
            );
    }
    return (
        <div>
            <h1>Personnes : </h1>
            <PersonneAdd sendData={updateList} />
            <ul>
                {personnes && personnes.map(p =>

                    <li key={p.id}>
                        <Link to={`/personne/${p.id}`}>{p.nom} {p.prenom}</Link>
                        <button onClick={() => deletePersonne(p.id)}> X </button>
                    </li>

                )}
            </ul>

        </div>
    )
}