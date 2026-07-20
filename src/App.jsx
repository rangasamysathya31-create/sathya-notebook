import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showQR, setShowQR] = useState(false);

  // BUDGET-FRIENDLY MAKEUP & ACCESSORIES KIT PRODUCTS (6 ITEMS)
  // BUDGET-FRIENDLY MAKEUP & ACCESSORIES KIT PRODUCTS (PERFECTED IMAGES)
  const products = [
    {
      name: "Matte Pastel Nail Polish Set",
      price: "₹79",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=500&q=80", 
      details: "Long-lasting, chip-resistant pastel shades perfect for daily wear.",
    },
    {
      name: "Minimalist Silver Stud Earring Set",
      price: "₹49",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80", 
      details: "Set of 3 pairs of hypoallergenic anti-tarnish everyday silver studs.",
    },
    {
      name: "Hydrating Rose Tint Lip Gloss",
      price: "₹99",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80", 
      details: "Non-sticky formula enriched with Vitamin E for naturally plump lips.",
    },
    
    {
      name: "Gentle Glowing Face Wash",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=80", 
      details: "Deep cleansing, sulfate-free face wash infused with rose extracts for instant radiance.",
    },
    {
      name: "Minimalist Dainty Butterfly Chain",
      price: "₹149",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80", 
      details: "Elegant gold-plated sleek chain with a cute aesthetic pendant, ideal for gifting.",
    }
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // QR GENERATOR
  const getQRCode = (amount) => {
    const price = amount.replace("₹", "");
    const upiLink = `upi://pay?pa=8220291319@fam&pn=Sathya&am=${price}&cu=INR`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;
  };

  // DETAILS PAGE
  if (selectedProduct) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <button
            onClick={() => {
              setSelectedProduct(null);
              setShowQR(false);
            }}
            style={styles.backBtn}
          >
            ← Back to Store
          </button>

          <div style={styles.detailsCard}>
            <div style={styles.imageWrapper}>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={styles.detailsImg}
              />
            </div>

            <div style={styles.detailsContent}>
              <h1 style={styles.title}>{selectedProduct.name}</h1>
              <p style={styles.price}>{selectedProduct.price}</p>
              <p style={styles.desc}>{selectedProduct.details}</p>

              {!showQR ? (
                <button style={styles.buyBtn} onClick={() => setShowQR(true)}>
                  Proceed to Buy
                </button>
              ) : (
                <div style={styles.qrSection}>
                  <h3 style={styles.qrHeading}>Scan & Pay via UPI</h3>
                  <div style={styles.qrContainer}>
                    <img
                      src={getQRCode(selectedProduct.price)}
                      alt="QR Code"
                      style={styles.qrCode}
                    />
                  </div>
                  <p style={styles.upiId}>UPI ID: 8220291319@fam</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // HOME PAGE
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Glow Kit Store</h1>

        {/* SEARCH BAR */}
        <div style={styles.searchBox}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search makeup, earrings, chain, face wash..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* PRODUCTS */}
        <div style={styles.productsGrid}>
          {filteredProducts.map((item, index) => (
            <div key={index} style={styles.card}>
              <img src={item.image} alt={item.name} style={styles.img} />
              <div style={styles.cardBody}>
                <h2 style={styles.name}>{item.name}</h2>
                <p style={styles.cardPrice}>{item.price}</p>
                <button
                  onClick={() => setSelectedProduct(item)}
                  style={styles.button}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <p style={styles.noResults}>No items found matching "{search}"</p>
          )}
        </div>
      </div>
    </div>
  );
}

// PINK & ROSE THEMED STYLES
const styles = {
  page: {
    background: "#fff1f2",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: "#0f172a",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  heading: {
    textAlign: "center",
    color: "#be185d",
    fontSize: "36px",
    fontWeight: "800",
    letterSpacing: "-0.5px",
    margin: "0 auto 30px",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    background: "white",
    borderRadius: "12px",
    padding: "12px 16px",
    border: "1px solid #ffe4e6",
    maxWidth: "450px",
    margin: "0 auto 50px",
    boxShadow: "0 4px 6px -1px rgba(219,39,119,0.05), 0 2px 4px -1px rgba(219,39,119,0.03)",
  },

  searchIcon: {
    fontSize: "18px",
    marginRight: "10px",
    opacity: 0.7,
  },

  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "16px",
    color: "#1e293b",
  },

  productsGrid: {
    display: "flex",
    gap: "24px",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    background: "white",
    width: "280px",
    borderRadius: "16px",
    boxShadow: "0 10px 15px -3px rgba(219,39,119,0.04), 0 4px 6px -2px rgba(219,39,119,0.04)",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    border: "1px solid #fff5f5",
    display: "flex",
    flexDirection: "column",
  },

  img: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },

  cardBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    justifyContent: "space-between",
  },

  name: {
    color: "#0f172a",
    fontSize: "18px",
    fontWeight: "700",
    margin: "0 0 8px 0",
  },

  cardPrice: {
    color: "#be185d",
    fontSize: "20px",
    fontWeight: "700",
    margin: "0 0 16px 0",
  },

  button: {
    background: "#ec4899",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    width: "100%",
    textAlign: "center",
  },

  backBtn: {
    background: "none",
    color: "#db2777",
    border: "none",
    padding: "8px 0",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "24px",
    display: "inline-flex",
    alignItems: "center",
  },

  detailsCard: {
    maxWidth: "800px",
    margin: "0 auto",
    background: "white",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 20px 25px -5px rgba(219,39,119,0.05), 0 10px 10px -5px rgba(219,39,119,0.04)",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexWrap: "wrap",
  },

  imageWrapper: {
    flex: "1 1 350px",
    maxHeight: "400px",
  },

  detailsImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  detailsContent: {
    padding: "40px",
    flex: "1 1 400px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  title: {
    color: "#0f172a",
    fontSize: "28px",
    fontWeight: "800",
    margin: "0 0 10px 0",
  },

  price: {
    color: "#be185d",
    fontSize: "26px",
    fontWeight: "800",
    margin: "0 0 16px 0",
  },

  desc: {
    fontSize: "16px",
    color: "#475569",
    lineHeight: "1.6",
    margin: "0 0 30px 0",
  },

  buyBtn: {
    background: "#f43f5e",
    color: "white",
    border: "none",
    padding: "14px 28px",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    width: "100%",
  },

  qrSection: {
    textAlign: "center",
    background: "#fff1f2",
    padding: "24px",
    borderRadius: "16px",
    border: "1px dashed #fecdd3",
  },

  qrHeading: {
    color: "#be185d",
    margin: "0 0 16px 0",
    fontSize: "18px",
    fontWeight: "700",
  },

  qrContainer: {
    background: "white",
    padding: "12px",
    display: "inline-block",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(219,39,119,0.05)",
  },

  qrCode: {
    width: "200px",
    height: "200px",
    display: "block",
  },

  upiId: {
    marginTop: "12px",
    fontSize: "14px",
    color: "#db2777",
    fontWeight: "600",
    margin: "12px 0 0 0",
  },

  noResults: {
    color: "#64748b",
    fontSize: "16px",
    marginTop: "20px",
    textAlign: "center",
    width: "100%",
  }
};