import { Link, useParams } from "react-router-dom";
export default function Tableau() {
const numbers = [2, 3, 8, 1]
const { id } = useParams();
const precedent = ( Number(id) - 1 + numbers.length) % numbers.length
const suivant = (Number(id) + 1) % numbers.length

return (
<div>
    <h2>Tableau : {numbers}</h2>
<Link to={`/tableau/${precedent}`}>
Precedent
</Link>
<p>{numbers[id]}</p>

<Link to={`/tableau/${suivant}`}>
Suivant
</Link>
</div>
);
}