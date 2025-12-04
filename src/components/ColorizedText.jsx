import React from "react";

export default function ColorizedText({ text, color }) {



const upperText = String(text).toUpperCase();

const style = {
  color: color,     // recebe o valor vindo da prop
  fontWeight: 600,  // só enfeite, deixa mais bonito
  fontSize: "1.2rem"
};

return <p style={style}>{upperText}</p>;

}