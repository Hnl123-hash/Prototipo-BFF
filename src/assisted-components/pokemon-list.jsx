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

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px",
    textAlign: "center",
    width: "180px",
    backgroundColor: "#fff",
    color: "#333",
    boxShadow: isHovered
      ? "0 8px 16px rgba(0,0,0,0.2)"
      : "0 2px 4px rgba(0,0,0,0.1)",
    transform: isHovered ? "scale(1.05)" : "scale(1)",
    transition: "all 0.2s ease-in-out",
    fontFamily: "sans-serif",
  };

  const nameStyle = { textTransform: "capitalize", margin: "10px 0 5px 0" };
  const infoSectionStyle = { marginTop: "10px", fontSize: "0.9em" };
  const abilityListStyle = {
    listStyle: "none",
    padding: 0,
    margin: "5px 0 0 0",
    color: "#666",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={pokemon.imageUrl}
        alt={pokemon.name}
        style={{ width: "96px", height: "96px" }}
      />
      <h3 style={nameStyle}>{pokemon.name}</h3>
      <div style={infoSectionStyle}>
        <strong>Types:</strong>
        <div>
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>
      </div>
      <div style={infoSectionStyle}>
        <strong>Abilities:</strong>
        <ul style={abilityListStyle}>
          {pokemon.abilities.map((ability) => (
            <li key={ability}>{ability}</li>
          ))}
        </ul>
      </div>
    </div>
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
