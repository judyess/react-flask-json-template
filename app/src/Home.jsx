import {useState} from "react";
import Plotter from "./Plotter";

    const Home = () => {
        // const [object to place, function to define and call in the component return] = useState();
        // in React, to change the value of a "var" use itsFunction(newValue), and not itsFunction = newValue.
        const [counter, counterFunction] = useState(0);
        const [text, textFunction] = useState("");
        const [inputVal, inputFunction] = useState("");

        const textfn = () => {
            textFunction("hi"); // sets the value for: "text"
         };
        const counterfn = () => {
            counterFunction(counter+1); // sets the value for: "counter"
        };
        let writeText = (event) => {
            const newValue = event.target.value;
            inputFunction(newValue); // sets the value for: "inputVal"
        };

        return (
        <div>
            <p><button type="button" id="test-button" onClick={textfn}>show</button>
                {text}</p>
            
            <p><button type="button" id="test-button" onClick={counterfn}>click</button>
                {counter}</p>

            <p><input placeholder="new text" onChange={writeText} />
            
            </p>{inputVal}
            <br></br>
            <Plotter />
        </div>
    );
};

export default Home;