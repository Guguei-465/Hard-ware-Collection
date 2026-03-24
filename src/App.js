import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Signup from './Component/Signup';
import Signin from './Component/Signin';
import GetHardware from './Component/GetHardware';
import AddHardware from './Component/AddHardware';
import MpesaPayment from './Component/MpesaPayment';


function App() {
    return (
    <Router>
    <div className="App">
       <div className='app-header'>
        <h1> HARD-WARE COLLECTION</h1>
       </div>
       {/* link to connect routes */}
       <nav>
        <Link to='/signup'
        className='btn btn-outline-light text-dark ms-2'>
        Signup
        </Link>
        <Link to='/signin' 
        className='btn btn-outline-light text-dark ms-2'>
        Signin
        </Link>
        <Link to='/'
        className='btn btn-outline-light text-dark ms-2'>
        Get Hardware
        </Link>
        <Link to='/addHardware'
        className='btn btn-outline-light text-dark ms-2'>
        Add Hardware
        </Link>
      </nav>
     
       <Routes>
        <Route path='/signup' element={<Signup/>} /> 
        <Route path='/signin' element={<Signin/>} /> 
        <Route path='/' element={<GetHardware/>} /> 
        <Route path='/addHardware' element={<AddHardware/>} /> 
        {/* <Route path='/mpesapayment' element={<MpesaPayment/>} />  */}
       </Routes>
    </div>
  </Router>
  );
}

export default App;
