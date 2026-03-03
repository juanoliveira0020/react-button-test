
import React from "react";

export const ActionButton = ({ label, labelColor }) => {
  return (
    <div>
      <span style={{ color: labelColor }}>{label}</span>
      <button onClick={() => console.log("ACTION_CLICK")}>
        Clique aqui
      </button>
    </div>
  );
};
