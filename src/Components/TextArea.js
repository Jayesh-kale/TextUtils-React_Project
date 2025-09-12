import React, { useState } from 'react';


export default function TextArea(props) {
    const [text, setText] = useState('');

    const handleupevent = () => {
        let newtext = text.toUpperCase();
        setText(newtext);
    };

    const handleloevent = () => {
        let newtext = text.toLowerCase();
        setText(newtext);
    };

    const handleTextChange = (event) => {
        setText(event.target.value);
    };



    function saveTextAsFile(text, fileNameToSaveAs) {
        const textFileAsBlob = new Blob([text], { type: 'text' });
        const downloadLink = document.createElement("a");
        downloadLink.download = fileNameToSaveAs;
        downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
        downloadLink.click();
    };

    const downloadtext = () => {
        saveTextAsFile(text, "myFile.txt");
    };

    const cleartext = () => {
        setText('');
    };

    
    return (
        <>
            <div className='container' style={{color: props.mode === 'dark' ? 'white' : '#0c3445' }}>
                <h2> {props.heading}</h2>
                <div className="mb-3 my-3">
                    <textarea className="form-control" value={text} placeholder='Enter your text here'
                     onChange={handleTextChange} style={{ backgroundColor: props.mode === 'dark' ? '#9f9f9f' : 'white',
                      color: props.mode === 'dark' ? 'white' : '#0c3445' }} id="mybox" rows="8"></textarea>
                </div>
                <button className='btn btn-primary mx-3 my-2' onClick={handleupevent}>ConvertToUppercase</button>
                <button className='btn btn-primary my-2' onClick={handleloevent}>ConvertToUppercase</button>
                <button className='btn btn-primary mx-3 my-2' onClick={downloadtext}>Save Your Text</button>
                <button type="button" className="btn btn-outline-danger my-2" onClick={cleartext}>Clear Text</button>
               
            </div>
            <div className='container my-3' style={{color: props.mode === 'dark' ? 'white' : '#0c3445' }}>
                <h3>Text Summary</h3>
                <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} Words and {text.length} Characters</p>
                <p>{0.008 * text.split('').length} Minutes to read</p>
                <h3>Preview</h3>
                <p>{text}</p>
            </div>
        </>

    );
}
