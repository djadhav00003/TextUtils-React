import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom';


export default function Navbar(props) {
  const [selectedColor, setSelectedColor] = useState("");
  const handleClick=(color)=>{
    setSelectedColor(color);
  }
  const handleToggle = () => {
    if (selectedColor === "") {
    props.showAlert("Please select a theme!", "danger");
    return; // stops execution
  }
    let theme = {
      bgColor:selectedColor==='#0B3D2E'?'#0B3D2E':selectedColor==='#042743'?'#042743':'#3A0F2B',
      color:selectedColor==='#0B3D2E'?'#E6FFF6':selectedColor==='#042743'?'#FFFFFF':'#FFEAF6',
      textAreaColor:selectedColor==='#0B3D2E'?'#5E7F76':selectedColor==='#042743'?'#808080':'#7A4E68',
    }
  props.toggleMode(theme);
  
 
  // reset selected button when toggled off
  if (props.mode==='dark') {
    setSelectedColor("");
  }
};
  return (
    <nav className={`navbar navbar-expand-lg  navbar-${props.mode} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          {props.title}
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                {props.about}
              </Link>
            </li>
          </ul>
          {/* <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form> */}
          <div className="d-flex align-items-center my-3 mx-3">
      <strong className="me-3">Select Background:</strong>

      <div className="btn-group" role="group">
        <button  className={`btn ${selectedColor === '#0B3D2E' ? 'btn-primary' : 'btn-secondary'}`}
         style={{backgroundColor:'#0B3D2E', width:'30px',color:'white'}} onClick={()=>handleClick('#0B3D2E')}>c</button>

        <button  className={`btn ${selectedColor === '#042743' ? 'btn-primary' : 'btn-secondary'}`}
         style={{backgroundColor:'#042743', width:'30px',color:'white'}} onClick={()=>handleClick('#042743')}>c</button>

        <button  className={`btn ${selectedColor === '#3A0F2B' ? 'btn-primary' : 'btn-secondary'}`}
         style={{backgroundColor:'#3A0F2B', width:'30px',color:'white'}} onClick={()=>handleClick('#3A0F2B')}>c</button>
      </div>
    </div>
       
          <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="switchCheckDefault"
              checked={props.mode==='dark'} 
              onClick={handleToggle}
            />
            <label className="form-check-label" htmlFor="switchCheckDefault">
              Enable Dark Mode
            </label>
          </div>
          </div>
        </div>
      
    </nav>
  );
}

Navbar.propTypes ={title:PropTypes.string,
    about:PropTypes.string
}

Navbar.defaultProps={
    title:"test",
    about:"about now"
};