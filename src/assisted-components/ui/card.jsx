function Card({ children, onMouseEnter, onMouseLeave, isHovered, onClick }) {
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
    cursor: "pointer",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default Card;
