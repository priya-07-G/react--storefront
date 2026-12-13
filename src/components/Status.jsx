export function Loader() {
  return <p className="status" role="status">Loading...</p>;
}

export function ErrorMessage({ message }) {
  return (
    <p className="status error" role="alert">
      {message || "Something went wrong. Please try again."}
    </p>
  );
}
