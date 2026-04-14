import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Signup from './Component/Signup';
import Signin from './Component/Signin';
import GetHardware from './Component/GetHardware';


import AddHardware from './Component/AddHardware';
import MpesaPayment from './Component/MpesaPayment';
import Navbar from './Component/Navbar.jsx';
import Footer from './Component/Footer.jsx';

function App() {
  return (
    <Router>
      <div className="App">

        <Navbar />

        <div className='app-header'>
          <h1 className='text-secondary bg-light'>Hard-Ware Collection</h1>
        </div>

        <nav>
          <Link to='/signup' className='btn btn-outline-primary ms-2'>Signup</Link> 
          <Link to='/signin' className='btn btn-outline-primary ms-2'>Signin</Link>
          <Link to='/adddevice' className='btn btn-outline-primary ms-2'>Add Hardware</Link>
          <Link to='/' className='btn btn-outline-primary ms-2'>Get Hardware</Link>
        </nav>

        <Routes>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/adddevice' element={<AddHardware/>}/>
          <Route path='/' element={<GetHardware/>}/>
          {/* <Route path='/makepayment' element={<MpesaPayment/>}/> */}
        </Routes>

        <Footer />

      </div>
    </Router>
  );
}

export default App;