import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom"
export default function PersonneDetails (){
    

    const { id } = useParams();
    const navigate = useNavigate();
        const { register, handleSubmit, reset} = useForm();
    console.log(id);

useEffect(() => {
        // axios({
        //     method: 'GET',
        //     url: 'http://localhost:5555/personnes'
        // }). then(response => console.log(response));

        axios.get(`http://localhost:5555/personnes/${id}`)
            .then(response => {
                console.log(response);
                reset(response.data);
            }
            );


    }, []);

    const updatePersonne= (data) => {

        axios.put(`http://localhost:5555/personnes/${id}`, data)
            .then(response => {
                console.log(response);
                navigate('/personne');

            }
            );


    }



   

    return (
        <div>
            <h2> details of the personne with id : ${id}</h2>
        
        <form onSubmit={handleSubmit(updatePersonne)}>
            <div>
            <label htmlFor="nom">Nom:</label>
            <input id="nom" {...register('nom')} />
        </div>
        <div>
            <label htmlFor="prenom">Prenom:</label>
            <input id="prenom" {...register('prenom')} />
       </div>
        <div>
            <label htmlFor="age">Age:</label>
            <input id="age" {...register('age')} />

        </div>

                    <button type="submit" >add</button> 
                    </form>
                    </div>
    )
}