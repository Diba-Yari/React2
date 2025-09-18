import React from "react";
import Pokecard from "./Pokecard";

function Pokedex({ pokemon }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Pokedex</h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {pokemon.map((p) => (
          <Pokecard key={p.id} pokemon={p} />
        ))}
      </div>
    </div>
  );
}

export default Pokedex;
