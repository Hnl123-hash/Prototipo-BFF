// AVISO: Este script assume que 'React' e 'ReactDOM'
// já estão disponíveis no escopo global da página (window.React).

// Um "placeholder" que será substituído pelo servidor.
const productData = "__DATA_PLACEHOLDER__";

function DynamicProductCard() {
  const cardStyle = {
    border: '1px solid #00c3ff',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
    maxWidth: '250px',
    fontFamily: 'sans-serif',
    backgroundColor: '#333',
    color: '#fff' // Adicionado para melhor contraste
  };

  return (
    <div style={cardStyle}>
      <img src={productData.imageUrl} alt={productData.name} style={{ width: '100%', borderRadius: '4px', marginBottom: '12px' }} />
      <h3>{productData.name}</h3>
      <p style={{ color: '#00c3ff', fontWeight: 'bold' }}>{productData.price}</p>
    </div>
  );
}

export default DynamicProductCard;