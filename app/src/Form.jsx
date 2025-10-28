import {useState, useEffect} from "react";

function Form(props) {
    const objArray = Object.entries(props.data); // this just creates an array of just the objects in the prop data, to be used to only reference data. Dont change this data.
    const propData = props.data; // this is the container that gets sent back to the parent component to update the server, used to store updates to the data. Change this data.

    const handleInputValues = (event, obj, key, oldValue) => {
        event.preventDefault();
        if(event.target.value !== ""){
            propData[obj.id][key] = event.target.value;          
        } else{
            propData[obj.id][key] = oldValue;
            console.log(propData[obj.id][key]);
            }}

    function onSubmitPost(event) {
        event.preventDefault();
        console.log(propData);
        //props.func(newValue);
    };

// This has nested map functions to map through the data objects, and then map through its keys and creates a form for it
    const formViewer = 
        objArray.map((item)=>{
        const link = Object.entries(item);  
        const keys = Object.keys(link[1][1]);
        const renderKeys = keys.filter(key=> key!=='id').map((key) => {
                const index = keys.indexOf(key);
                return(
                    <div className="dataGrid" key={`${key}${index}`}>                        
                    <label >{key}</label>
                    <input type="text" key={`${key}${index}`} placeholder={item[1][`${key}`]} onFocus={(event)=>event.target.select()} onChange={(event)=>handleInputValues(event, item[1], key, item[1][key])}/>
                    </div>)});
        return(
            <div key={`${item[1].id}`}>
            <h2 className="template-title">Link {item[1].id}</h2> 
            <div>{renderKeys}</div>
            </div>)});

    return(
        <div>
            <form id="myForm" onSubmit={onSubmitPost}>
                <div>{formViewer}</div><br/>
                <button className="formBox" id="save" type="submit">Update</button>
            </form>
            <DisplayCoords />
        </div>
    );
};
export default Form


/* Copy Pastables: 
                JSON.stringify(item[key])
                `${thisKeyStr}`
-------
const DisplayCoords = (() => {
    const msg = "Hello World";
    return(
        <div>
            <h1>{msg}</h1>
        </div>
    );})

In main return():   <div><DisplayCoords/></div>
-----

const [linkData, setLinkData] = useState({
            id: '',
            length: '',
            theta: '',
            phi: ''});
    call:   setLinkData({...obj, [key]:value});
*/
