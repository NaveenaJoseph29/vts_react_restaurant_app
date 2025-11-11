import React from "react";

function MenuItem({ name, price, description, isSpecial }) {
  return (
    <div style={{ textAlign: "left", margin: "10px 0", padding: "5px 0" }}>
      <h3 style={{ margin: 0 }}>
        {name} {isSpecial && <span>🌶️</span>}{" "}
        <span style={{ float: "right", color: "green" }}>₹{price}</span>
      </h3>
      <p style={{ margin: "5px 0", color: "#555" }}>{description}</p>
      <hr style={{ borderTop: "1px dashed #ccc" }} />
    </div>
  );
}

export default MenuItem;
