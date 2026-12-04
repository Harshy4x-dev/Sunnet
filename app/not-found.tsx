export default function NotFound() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      textAlign: "center",
      padding: "30px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div>
        <h1 style={{fontSize: "70px", color: "#f58220"}}>404</h1>
        <h2>Page Not Found</h2>
        <p style={{margin: "15px 0", color: "#666"}}>
          Sorry, this page could not be found.
        </p>
        <a href="/" style={{
          display: "inline-block",
          background: "#159447",
          color: "white",
          padding: "12px 22px",
          borderRadius: "6px",
          textDecoration: "none"
        }}>
          Back to SUNNET
        </a>
      </div>
    </main>
  );
}
