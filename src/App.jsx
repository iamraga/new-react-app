import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [ourBackendData, setOurBackendData] = useState(null);
  const apiUrl = import.meta.env.VITE_MOCK_API_URL;
  const backendUrl = import.meta.env.VITE_OUR_BACKEND_URL;

  console.log(backendUrl);

  useEffect(() => {
    fetch(`${apiUrl}/todos/1`)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Fetch error:", err));

    fetch(`${backendUrl}/chicken`)
      .then((res) => res.json())
      .then((json) => setOurBackendData(json))
      .catch((err) => console.error("Fetch error:", err));
  }, [apiUrl]);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Hello</h1>
      {data ? (
        <pre style={{ padding: "1rem" }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      ) : (
        <p>Loading...</p>
      )}

      {ourBackendData ? (
        <pre style={{ padding: "1rem" }}>
          {JSON.stringify(ourBackendData, null, 2)}
        </pre>
      ) : (
        <p>BE Loading...</p>
      )}
    </div>
  );
}

export default App;
