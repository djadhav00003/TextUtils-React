
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import About from './components/About';

function App() {
  const [mode,setMode] = useState('light');
  const [alert,setAlert] = useState(null);
  const [theme,changeTheme] = useState(null);

  const showAlert=(message,type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const toggleMode=(theme)=>{
    if(mode==='light'){
      setMode('dark');
      document.body.style.backgroundColor=theme.bgColor;
      changeTheme(theme);
      showAlert("Dark mode has been enabled","success")
    }
     else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("Light mode has been enabled","success")
    }
  }
  return (
    <>
     <Router>
<Navbar title="TextUtils" about="my About" mode={mode} toggleMode={toggleMode} showAlert={showAlert}></Navbar>
<Alert alert={alert}/>
<div className="container my-3">
{/* <TextForm heading="Enter the text to analyse below"mode={mode} showAlert={showAlert} theme={theme}/>
<About></About> */}
    <Routes>
      <Route path="/about" element={<About mode={mode} />} />
      <Route path="/" element={<TextForm heading="Enter the text to analyse below" mode={mode} showAlert={showAlert} theme={theme}/>} />
    </Routes>
</div>
</Router>
    </>
   
  );
}

export default App;
