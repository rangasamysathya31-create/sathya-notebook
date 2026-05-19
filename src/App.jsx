import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      name: "Classmate Notebook",
      price: "₹99",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=500",
      details: "Best notebook for school and college writing.",
    },
    {
      name: "Long Notebook",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500",
      details: "Long size notebook with smooth pages.",
    },
    {
      name: "Spiral Notebook",
      price: "₹149",
      image: "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=500",
      details: "Easy to use spiral notebook for daily notes.",
    },
    {
      name: "Drawing Notebook",
      price: "₹199",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
      details: "Perfect notebook for drawing and sketching.",
    },
    {
      name: "Geometry Box",
      price: "₹249",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=500",
      details: "Complete geometry box for students.",
    },
    {
      name: "School Bag",
      price: "₹599",
      image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=500",
      details: "Strong and stylish school bag.",
    },
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedProduct) {
    return (
      <div style={styles.page}>
        <button onClick={() => setSelectedProduct(null)} style={styles.backBtn}>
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

          <button style={styles.buyBtn}>Buy Now</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>NOTEBOOK STORE</h1>

      <div style={styles.searchBox}>
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
      </div>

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
    fontSize: "46px",
    background: "white",
    width: "fit-content",
    margin: "0 auto 35px",
    padding: "15px 40px",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(147,51,234,0.25)",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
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
  },
  name: {
    color: "#9333ea",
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
  },
  title: {
    color: "#9333ea",
  },
  desc: {
    fontSize: "18px",
    color: "#333",
  },
  buyBtn: {
    background: "green",
    color: "white",
    border: "none",
    padding: "14px 35px",
    borderRadius: "30px",
    fontSize: "18px",
    cursor: "pointer",
  },
};