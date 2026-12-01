import { useState } from "react";
import "./EV.css";


export const LiftState = () => {
    const [inputValue, setInputValue] = useState("");

    return (
        <>
            <InputComponent inputValue={inputValue} onInputChange={setInputValue} />
            <DisplayComponent inputValue={inputValue} />
        </>
    );
};

const InputComponent = ({ inputValue, onInputChange }) => {
    return (
        <input
            type="text"
            placeholder="Enter your name"
            value={inputValue}
            onChange={(event) => onInputChange(event.target.value)}
        />
    );
};

const DisplayComponent = ({ inputValue }) => {
    return (
        <p>The current input value is: {inputValue}</p>
    );
};