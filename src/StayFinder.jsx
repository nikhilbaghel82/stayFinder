import { useState, useEffect } from "react";

const API_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";
const PAGE_SIZE = 6;

export default function StayFinder() {
  const [hotels, setHotels] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((json) => {
        setHotels(json.data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function moveToWishlist(hotel) {
    if (wishlist.find((h) => h.id === hotel.id)) return;
    setWishlist([...wishlist, hotel]);
  }

  const totalPages = Math.ceil(hotels.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const currentHotels = hotels.slice(start, start + PAGE_SIZE);

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          Stay<span style={{ color: "#e63950" }}>Finder</span>
        </div>
        <div style={styles.navLinks}>
          <a style={styles.link}>Hotels</a>
          <a style={styles.link}>Wishlist ({wishlist.length})</a>
          <a style={styles.link}>Contact</a>
        </div>
      </nav>

      <div style={styles.container}>
        {loading && <p style={styles.status}>Loading hotels...</p>}
        {error && <p style={styles.status}>Error: {error}</p>}

        {currentHotels.map((hotel) => (
          <div key={hotel.id} style={styles.card}>
            <img src={hotel.thumbnail} alt={hotel.name} style={styles.image} />
            <div style={styles.info}>
              <h2 style={styles.name}>{hotel.name}</h2>
              <p style={styles.desc}>{hotel.description}</p>
              <div style={styles.row}>
                <span>Location : {hotel.location}</span>
                <span>Rating : {hotel.rating}</span>
              </div>
              <div style={styles.row}>
                <span>Price : Rs {hotel.price}/-</span>
                <button
                  style={styles.wishlistBtn}
                  onClick={() => moveToWishlist(hotel)}
                >
                  {wishlist.find((h) => h.id === hotel.id)
                    ? "Added"
                    : "Move To Wishlist"}
                </button>
              </div>
            </div>
          </div>
        ))}

        {!loading && !error && (
          <div style={styles.pagination}>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(0, 16)
              .map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  style={{
                    ...styles.pageBtn,
                    ...(p === page ? styles.pageBtnActive : {}),
                  }}
                >
                  {p}
                </button>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#0d0d0d",
    color: "#f2f2f2",
    minHeight: "100vh",
    fontFamily: "Segoe UI, Arial, sans-serif",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    borderBottom: "1px solid #222",
  },
  logo: { fontSize: 28, fontWeight: "bold" },
  navLinks: { display: "flex", gap: 24 },
  link: { color: "#f2f2f2", textDecoration: "underline", cursor: "pointer" },
  container: { maxWidth: 900, margin: "0 auto", padding: "24px 16px" },
  status: { textAlign: "center", padding: 40, fontSize: 18 },
  card: {
    display: "flex",
    gap: 24,
    border: "1px solid #333",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  image: {
    width: 260,
    height: 200,
    objectFit: "cover",
    borderRadius: 10,
    flexShrink: 0,
  },
  info: { display: "flex", flexDirection: "column", gap: 10, flex: 1 },
  name: { margin: 0, fontSize: 22 },
  desc: { margin: 0, color: "#ccc", lineHeight: 1.5 },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#bbb",
  },
  wishlistBtn: {
    background: "#f2f2f2",
    color: "#111",
    border: "none",
    borderRadius: 6,
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: 500,
  },
  pagination: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    marginTop: 20,
  },
  pageBtn: {
    background: "#1a1a1a",
    color: "#f2f2f2",
    border: "1px solid #333",
    borderRadius: 6,
    padding: "6px 12px",
    cursor: "pointer",
  },
  pageBtnActive: { background: "#e63950", borderColor: "#e63950" },
};