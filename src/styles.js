export const container = {
  padding: 32,
  maxWidth: 600,
  margin: "40px auto",
  background: "#fff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  borderRadius: 8,
};

export const mainTitle = {
  fontSize: 28,
  marginBottom: 30,
  fontWeight: 600,
  textAlign: "center",
};

export const sectionTitle = {
  fontSize: 20,
  marginBottom: 20,
  fontWeight: 500,
};

export const button = {
  display: "block",
  margin: "10px 0",
  width: 140,
  height: 40,
  border: "1px solid #ddd",
  borderRadius: 6,
  background: "white",
  color: "#333",
  cursor: "pointer",
  fontSize: 16,
  transition: "background 0.15s",
};

export const buttonActive = {
  background: "#3b82f6",
  color: "#fff",
};

export const buttonMatched = {
  background: "#22c55e",
  color: "#fff",
};

export const buttonWrong = {
  background: "#ef4444",
  color: "#fff",
};

export const refreshButton = {
  ...button,
  background: "#f3f4f6",
  color: "#333",
  marginBottom: 26,
  fontWeight: 500,
  fontSize: 15,
  width: 180,
};
