import React from "react";
import ColorizedText from "./components/ColorizedText";
import MyButton from "./components/MyButton";

export default function App() {
  return (
    <div>
      <ColorizedText text="Olá, React!" color="red" /> 
      <ColorizedText text="Esse é um desafio" color="green" />
      <MyButton label="Baixar CV" />
    </div>
    
  );
}


