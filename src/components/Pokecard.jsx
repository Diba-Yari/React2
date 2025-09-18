import React from "react";

function Pokecard({ pokemon }) {
  return (
    <div
      style={{
        backgroundColor: "#d3d3d3",
        borderRadius: "8px",
        padding: "1rem",
        margin: "1rem",
        textAlign: "center",
        width: "150px",
      }}
    >
      <h3 style={{ color: "blue" }}>{pokemon.name}</h3>
      <img src={pokemon.image} alt={pokemon.name} />
      <p>
        <b>Type:</b> {pokemon.type}
      </p>
    </div>
  );
}

export default Pokecard;
