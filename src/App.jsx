import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showQR, setShowQR] = useState(false);

  const products = [
    {
      name: "Classmate Notebook",
      price: "₹99",
      image:
        "https://images.unsplash.com/photo-1544717305-2782549b5136?w=500",
      details: "Best notebook for school and college writing.",
    },
    {
      name: "Long Notebook",
      price: "₹120",
      image:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500",
      details: "Long size notebook with smooth pages.",
    },
    {
      name: "Spiral Notebook",
      price: "₹149",
      image:
        "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=500",
      details: "Easy to use spiral notebook for daily notes.",
    },
    {
      name: "Drawing Notebook",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
      details: "Perfect notebook for drawing and sketching.",
    },
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // QR GENERATOR
  const getQRCode = (amount) => {
    const price = amount.replace("₹", "");

    const upiLink = `upi://pay?pa=8220291319@ibl&pn=Ramnivash&am=${price}&cu=INR`;

    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
      upiLink
    )}`;
  };

  // DETAILS PAGE
  if (selectedProduct) {
    return (
      <div style={styles.page}>
        <button
          onClick={() => {
            setSelectedProduct(null);
            setShowQR(false);
          }}
          style={styles.backBtn}
        >
          ← Back
        </button>

        <div style={styles.detailsCard}>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            style={styles.detailsImg}
          />

          <h1 style={styles.title}>{selectedProduct.name}</h1>

          <h2 style={styles.price}>{selectedProduct.price}</h2>

          <p style={styles.desc}>{selectedProduct.details}</p>

          {!showQR ? (
            <button
              style={styles.buyBtn}
              onClick={() => setShowQR(true)}
            >
              Buy Now
            </button>
          ) : (
            <div style={{ marginTop: "25px" }}>
              <h2 style={{ color: "#9333ea", marginBottom: "20px" }}>
                Scan & Pay
              </h2>

              <img
                src={getQRCode(selectedProduct.price)}
                alt="QR Code"
                style={{
                  width: "250px",
                  height: "250px",
                  borderRadius: "20px",
                  border: "4px solid #9333ea",
                }}
              />

              <p
                style={{
                  marginTop: "15px",
                  fontSize: "18px",
                  color: "#444",
                }}
              >
                UPI ID : 8220291319@ibl
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // HOME PAGE
  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>NOTEBOOK STORE</h1>

      {/* SEARCH BAR */}
      <div style={styles.searchBox}>
        <span style={{ color: "#9333ea", fontSize: "20px" }}>🔍</span>

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* PRODUCTS */}
      <div style={styles.products}>
        {filteredProducts.map((item, index) => (
          <div key={index} style={styles.card}>
            <img src={item.image} alt={item.name} style={styles.img} />

            <h2 style={styles.name}>{item.name}</h2>

            <p style={styles.price}>{item.price}</p>

            <button
              onClick={() => setSelectedProduct(item)}
              style={styles.button}
            >
              Select Product
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// STYLES
const styles = {
  page: {
    background: "linear-gradient(to right, #f3e8ff, #fae8ff)",
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "'Times New Roman', serif",
  },

  heading: {
    textAlign: "center",
    color: "#9333ea",
    fontSize: "48px",
    fontWeight: "bold",
    background: "white",
    width: "fit-content",
    margin: "0 auto 40px",
    padding: "16px 45px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(147,51,234,0.25)",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    background: "white",
    borderRadius: "35px",
    padding: "10px 18px",
    border: "2px solid #9333ea",
    width: "300px",
    margin: "0 auto 45px",
  },

  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "16px",
    marginLeft: "10px",
  },

  products: {
    display: "flex",
    gap: "30px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    background: "white",
    width: "260px",
    padding: "20px",
    borderRadius: "25px",
    boxShadow: "0 10px 25px rgba(147,51,234,0.2)",
    textAlign: "center",
    border: "2px solid #9333ea",
  },

  img: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "20px",
    marginBottom: "15px",
  },

  name: {
    color: "#9333ea",
    marginBottom: "10px",
    fontSize: "24px",
  },

  price: {
    color: "green",
    fontSize: "24px",
    fontWeight: "bold",
  },

  button: {
    background: "#9333ea",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "30px",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    fontWeight: "bold",
  },

  backBtn: {
    background: "#9333ea",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "16px",
    marginBottom: "20px",
  },

  detailsCard: {
    maxWidth: "500px",
    margin: "30px auto",
    background: "white",
    padding: "30px",
    borderRadius: "25px",
    textAlign: "center",
    border: "2px solid #9333ea",
    boxShadow: "0 10px 25px rgba(147,51,234,0.2)",
  },

  detailsImg: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "20px",
    marginBottom: "20px",
  },

  title: {
    color: "#9333ea",
    marginBottom: "10px",
  },

  desc: {
    fontSize: "18px",
    color: "#333",
    marginBottom: "20px",
  },

  buyBtn: {
    background: "green",
    color: "white",
    border: "none",
    padding: "14px 35px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
