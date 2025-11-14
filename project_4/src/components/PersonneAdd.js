import { useState } from "react";
// import yup from 'yup'
import { fr } from 'yup-locales'
import { setLocale } from 'yup'
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import axios from "axios";

const yup = require('yup')




const  PersonneAdd = ({ sendData}) => {

    setLocale(fr);
    const validationSchema = yup.object().shape({
    nom: yup.string().required().max(30),
    prenom:yup.string().required()
    .matches(/^[A-Z]{1}.*/, "le prenom doit commencer par une majuscule"),
    age: yup.number().min(18).max(150),
});
    const { register, handleSubmit, reset,  formState: { errors, isValid, isSubmitSuccessful } } = useForm({
resolver: yupResolver(validationSchema)
});

//     const [formData, setFormData] = useState({
//         nom: '',
//         prenom: '',
//         age: ''
//     });

//     const [errors , setErrors] = useState({});



    // const validate = async () => {
    //     const allErrors = {};
    //     try{
    //         console.log(formData);
    //     await validationSchema.validate(formData, { abortEarly:false});
    //         console.log(formData);
    //         return {};
    // } catch(validationErrors){
    //     console.log('exception');
    //     validationErrors.inner.forEach((error) => {
    //         allErrors[error.path] = error.message
    //     });
    //     return allErrors

    // }
    
    // }
    const addPersonne = async (formData) => {
        // e.preventDefault();
        console.log(formData);
        axios.post('http://localhost:5555/personnes', formData)
        .then((res)=> {
            console.log("Formulaire sent to the API");
            sendData(res.data)
            reset();
        })
        // const formErrors = await validate();
        // if(Object.keys(formErrors).length === 0){
        //     setErrors({});
        // }else{
        //     setErrors(formErrors);
        // }
        reset();

    }

    // const handleInputChange= (e) => {
    //     const { name, value} = e.target;
    //     setFormData({
    //         ...formData,
    //         [name]: value
    //     })
    // }

    return (
        <form onSubmit={handleSubmit(addPersonne)}>
            {
isSubmitSuccessful &&
<span style={{ color: 'white', backgroundColor: 'dodgerblue' }}>
Ajout effectu´e avec succ`es
</span>
}
        <div>
            <label htmlFor="nom">Nom:</label>
            <input id="nom" {...register('nom')} />
{errors.nom && <span style={{ color: 'red' }}>{errors.nom.message}</span>}
        </div>
        <div>
            <label htmlFor="prenom">Prenom:</label>
            <input id="prenom" {...register('prenom')} />
{errors.prenom && <span style={{ color: 'red' }}>{errors.prenom.message}</span>}
        </div>
        <div>
            <label htmlFor="age">Age:</label>
            <input id="age" {...register('age')} />
{errors.age && <span style={{ color: 'red' }}>{errors.age.message}</span>}
        </div>

                    <button type="submit" disabled={!isValid}>add</button> 
                    </form>

    );
}


export default PersonneAdd;