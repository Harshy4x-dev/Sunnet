export default function Loading() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{textAlign: "center"}}>
        <h1 style={{color: "#159447", fontSize: "32px"}}>
          SUN<span style={{color: "#f58220"}}>NET</span>
        </h1>
        <p style={{marginTop: "12px", color: "#777"}}>
          Loading your marketplace...
        </p>
      </div>
    </main>
  );
}
