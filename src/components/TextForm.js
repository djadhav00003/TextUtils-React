import React,{useState} from 'react'


export default function TextForm(props) {
    const handleUpClick =()=>{
        console.log("Uppercase was Clicked" + text);
        let newText =text.toUpperCase();
     setText(newText);
     props.showAlert("Converted to uppercase!","success")
    }

    const handleLoClick =()=>{
        console.log("Uppercase was Clicked" + text);
        let newText =text.toLowerCase();
     setText(newText);
      props.showAlert("Converted to lowercase!","success")
    }

    const handleOnChange =(event)=>{
        console.log("On Change Trigerred");
        setText(event.target.value)
    }
    const handleFirstCapital =()=>{
         let newText =text;
         let words=newText.split(' ');
         let capitalizedWord= words.map(word=>{
          if(word.length>0){
            return word.charAt(0).toUpperCase()+word.slice(1).toLowerCase();
          }
          return word;
         })
     setText(capitalizedWord.join(' '));
      props.showAlert("Converted to tittlecase!","success")
    }

    const [text,setText]=useState('Enter text here');
     
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?props.theme.color:'#042743'}}>
  <h1>{props.heading} </h1>
<div className="mb-3">
  <label htmlFor="myBox" className="form-label"></label>
  <textarea className="form-control" onChange={handleOnChange} value={text} id="myBox" rows="8" style={{backgroundColor:props.mode==='dark'?props.theme.bgColor:'white',
  color:props.mode==='dark'?props.theme.color:'#042743'
  }}></textarea>
</div>
<button className='btn btn-primary mx-2' onClick={handleUpClick}>Convert to Uppercase</button>
<button className='btn btn-primary mx-2' onClick={handleLoClick}>Convert to Lowercase</button>
<button className='btn btn-primary mx-2' onClick={handleFirstCapital}>Convert to Titlecase</button>
    </div>
    <div className="container my-3" style={{color:props.mode==='dark'?props.theme.color:'#042743'}}>
      <h1>Your text summary</h1>
      <p>{text.trim().split(/\s+/).filter(word => word.length !== 0).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h3>Preview</h3>
      <p>{text.length>0?text:"Enter something to preview it here"}</p>
    </div>
    </>
  )
}
