import React from "react";


export default function MyButton({ label = "Baixar CV", className = "", onClick, disabled = false }) { 

function handleClick(event) {

alert(`A label desse botão é ${label}`);

if (typeof onClick === "function") {
      onClick(event);
    }
}

return (
    <button
      type="button"
      className={className}
      onClick={handleClick}
      disabled={disabled}
      aria-label={label} // ajuda leitores de tela
    >
      {label}
    </button>
  );
}
