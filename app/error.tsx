"use client";

export default function ErrorPage({
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      textAlign: "center",
      padding: "25px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div>
        <h1 style={{color: "#159447", fontSize: "35px"}}>
          Something went wrong
        </h1>
        <p style={{margin: "15px 0", color: "#777"}}>
          Please try loading SUNNET again.
        </p>
        <button
          onClick={() => reset()}
          style={{
            background: "#f58220",
            color: "white",
            border: 0,
            padding: "13px 25px",
            borderRadius: "6px"
          }}
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
