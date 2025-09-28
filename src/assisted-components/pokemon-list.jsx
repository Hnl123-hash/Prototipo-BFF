import clsx from "clsx";
import Card from "./ui/card.jsx";
import { useState } from "react";

const pokemonListData = "__DATA_PLACEHOLDER__";

const TypeBadge = ({ type }) => {
  const colors = {
    fire: "#FFA07A",
    grass: "#98D8D8",
    water: "#87CEEB",
    bug: "#90EE90",
    normal: "#D3D3D3",
    poison: "#DA70D6",
    electric: "#FFD700",
    ground: "#F4A460",
    fairy: "#FFB6C1",
    fighting: "#FF6347",
    psychic: "#FF69B4",
    rock: "#B0C4DE",
    ghost: "#8A2BE2",
    ice: "#ADD8E6",
    dragon: "#6A5ACD",
    steel: "#708090",
    flying: "#87CEFA",
  };
  const badgeStyle = {
    backgroundColor: colors[type] || "#A9A9A9",
    color: "#333",
    padding: "2px 8px",
    margin: "2px",
    borderRadius: "4px",
    fontSize: "0.8em",
    textTransform: "capitalize",
  };
  return <span style={badgeStyle}>{type}</span>;
};

function PokemonCard({ pokemon }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    // 1. Cria um evento customizado. O nome 'assistido:pokemon:selecionado' é nosso "contrato".
    const event = new CustomEvent("assistido:pokemon:selecionado", {
      detail: pokemon, // 2. O 'detail' é o payload, carregando os dados do pokémon clicado.
      bubbles: true, // Permite que o evento "borbulhe" pela árvore DOM.
      composed: true, // Permite que o evento cruze a fronteira do Shadow DOM (boa prática).
    });

    // 3. Dispara o evento no objeto 'window', tornando-o global.
    window.dispatchEvent(event);
    console.log(`Evento disparado para: ${pokemon.name}`);
  };

  return (
    <Card
      isHovered={isHovered}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <img
        src={pokemon.imageUrl}
        alt={pokemon.name}
        style={{ width: "96px", height: "96px" }}
      />
      <h3 style={{ textTransform: "capitalize", margin: "10px 0 5px 0" }}>
        {pokemon.name}
      </h3>
      <div
        className={clsx("info-section")}
        style={{ marginTop: "10px", fontSize: "0.9em" }}
      >
        <strong>Types:</strong>
        <div>
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>
      <div
        className={clsx("info-section")}
        style={{ marginTop: "10px", fontSize: "0.9em" }}
      >
        <strong>Abilities:</strong>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "5px 0 0 0",
            color: "#666",
          }}
        >
          {pokemon.abilities.map((ability) => (
            <li key={ability}>{ability}</li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function DynamicPokemonList() {
  const listStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    padding: "20px",
  };

  return (
    <div style={listStyle}>
      {pokemonListData.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}

export default DynamicPokemonList;
