
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForms from './Components/TextForms';
import React, { useState } from 'react';
import Alert from './Components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";


function App() { 
  const[mode,setMode] = useState('light ');
  const[alert,setAlert] = useState(null)
  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(()=>{
      setAlert(null);
    },2000);

    

  }
  const toggleMode=()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor='#042743';
      document.title ='TextUtils - Dark Mode';
showAlert("Dark mode has been enabled", "success")
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      document.title ='TextUtils - Light Mode';
     showAlert("light mode has been enabled", "success")
    }
  }
  return (
    <>    
    <Router>
   <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode}/>
   <Alert alert={alert}/>
   <div className="container my-3">
         
          <Routes>
  <Route path="/about" element={<About />} />

  <Route
  path="/"
  element={
    <TextForms 
      showAlert={showAlert} 
      heading="Enter the text to analyse" 
      mode={mode} 
    />
  }
/>
</Routes>
       
         </div>
        </Router>
   
  
  
</>
 );
}

export default App;
