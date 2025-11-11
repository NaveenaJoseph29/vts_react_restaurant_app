import React from "react";
import MenuItem from "./MenuItem";

function MenuSection({ categoryTitle, items }) {
  return (
    <div
      style={{
        marginTop: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        width: "80%",
        marginLeft: "auto",
        marginRight: "auto",
        backgroundColor: "#fafafa",
      }}
    >
      <h2 style={{ borderBottom: "2px solid #ccc", paddingBottom: "5px" }}>{categoryTitle}</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li key={item.id}>
            <MenuItem
              name={item.name}
              price={item.price}
              description={item.description}
              isSpecial={item.isSpecial}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuSection;
