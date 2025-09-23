import React, {useState} from 'react'


export default function TextForms(props){
    const handleUpClick = ()=>{
        console.log("UpperCase was clicked" + text );
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase","Success"); 
    }
    const handleLowClick = ()=>{
        console.log("UpperCase was clicked" + text );
        let newText = text.toLowerCase();
        setText(newText)
         props.showAlert("Converted to lowercase","Success"); 
    }
     const handleOnChange= (event)=>{
        console.log("UpperCase was changed");
        setText(event.target.value);
        
    }
    const[text, setText] = useState('Enter text here');
return (
    <>
    <div className = "container" style ={{backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
          color: props.mode === 'dark' ? 'white' : '#042743',}}>
        <h1> {props.heading}</h1>
<div className="mb-3">
<textarea className ="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
              color: props.mode === 'dark' ? 'white' : '#042743'}} id="myBox" rows="8"></textarea>
</div>  
<button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to UpperCase</button>
 <button className="btn btn-primary mx=2 " onClick={handleLowClick}>Convert to LowerCase</button>
    </div>
    <div className ="container my-3" style ={{backgroundColor: props.mode === 'dark' ? '#042743' : 'white',
          color: props.mode === 'dark' ? 'white' : '#042743',}}>
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes read </p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"enter smthg to preview"} </p>
    </div>
    </>
)}