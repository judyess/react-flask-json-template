import {useEffect, useState} from "react"; 
import Form from "./Form";
import axios from "axios";

function Formhandler (){
    const [serverData, setServerData] = useState([]);

    useEffect(() => {
        axios.get('http://127.0.0.1:5000/mydata')
            .then(response => {
                setServerData(response.data.mydata); // the data in db.json is called "custom"
        }).catch(error => {
            console.error('Error fetching data:', error);
          });
        return(reset());
    }, []);   // <- everytime the list of options changes, then it 'GET's' the data from the server again. 
                        //  The list of options change when new objects are posted to the server. So this component refreshes, which causes it to GET the server data again

    function reset(){
        setServerData([]);
    }

    //NEED TO UPDATE/FIX 
    const updateData = async(newIncData)=>{
        try {
            const response = await axios.post(`http://127.0.0.1:5000/mydata/`, newIncData)
            console.log('Update successful:', response.data);
        } catch(error) {
            console.log("error updating data: ", error)
        }
    }

    // NEED TO REPLACE WITH AXIOS
    function postData(objData) {
        fetch(`http://127.0.0.1:5000/mydata/${id}`, {
            method: "PUT",
            body: JSON.stringify({
                data:objData}), 
            headers: {"Content-type": "application/JSON; charset=UTF-8"}
        }).then((response) => response.json())
        .then((newData)=> console.log(newData));
        reset();
    }

    return(
        <div>
            <br/>
            {serverData && <Form data={serverData} func={updateData}/>}
        </div>
    )
}

export default Formhandler