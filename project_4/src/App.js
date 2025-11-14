import './App.css';
import { Link } from 'react-router-dom';
import AppRoutes from './routes';

function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li> 
            <Link to="/personne">Personnes</Link>
          </li>
          <li> 
            <Link to="/address?ville=casa&bd=inara">Casa , Inara</Link>
          </li>
          <li> 
            <Link to="/calcul/plus?val1=2&val2=6">2+6</Link>
          </li>
          <li> 
            <Link to="/calcul/moins?val1=2&val2=6">2-6</Link>
          </li>
          <li> 
            <Link to="/calcul/fois?val1=2&val2=6">2*6</Link>
          </li>
          <li> 
            <Link to="/calcul/div?val1=2&val2=6">2/6</Link>
          </li>
          <li> 
            <Link to="/tableau/0">tableau</Link>
          </li>
        </ul>
      </nav>
      <AppRoutes />
    </div>
  );
}

export default App;
