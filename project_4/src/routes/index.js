import { Route, Routes } from "react-router-dom";
import PersonneDetails from "../components/PersonneDetails";
import Address from "../components/Address";
import Calcul from "../components/calcul";
import Personne from "../components/Personne";
import Tableau from "../components/Tableau";


const AppRoutes = () =>{
    return (
        <Routes>
            {/* <Route path="/" element={<Home></Home>} /> */}
            <Route path="/personne" element={<Personne/>} />
            <Route path="/personne/:id" element={<PersonneDetails />} />
            <Route path="/address" element={<Address />} />
            <Route path="/calcul/:op" element={<Calcul />} />
            <Route path="/tableau/:id" element={<Tableau />} />
            <Route path="/tableau" element={<Tableau />} />
        </Routes>
    );
};

export default AppRoutes;