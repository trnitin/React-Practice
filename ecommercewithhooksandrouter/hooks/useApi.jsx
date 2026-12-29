import { useState, useEffect } from "react";
export const useApi = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    if (!endpoint) return;
    let controller = new AbortController();
    let signal = controller.signal;

    const fetchData = async () => {
      try {
        const response = await fetch(endpoint, { signal });
        if (!response.ok) {
          throw new Error("error");
        }
        const data = await response.json();
        setData(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort;
  }, [endpoint]);

  return { data, error, loading };
};
