import { useState, useEffect } from "react";
// import { productProps } from "./productsList";

const CallApi = (endp: string) => {
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [error, seterror] = useState(null);

  useEffect(() => {
    if (!endp) return;
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      try {
        const data = await fetch(endp, { signal });
        if (!data.ok) {
          throw new Error("Failed to fetch");
        }
        const response = await data.json();
        console.log(response), "Sda";

        setData(response);
      } catch (err:any) {
        // seterror(err);
        if (err.name !== "AbortError") {
          seterror(err);
        }
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      }
    };
    fetchData();
    // return () => {};
    return () => controller.abort(); // Clean up on unmount
  }, [endp]);

  return { data, loading, error };
};

export default CallApi;
