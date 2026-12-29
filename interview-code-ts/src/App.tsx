import "./styles.css";
import Counter1 from "./components/counter1";
import ProductList from "./components/productsList";
import Timer from "./components/timer";
import { useState, useEffect } from "react";
import WindowResize from "./components/windowSize";
import CallApi from "./components/CallApi";

export default function App() {
  // const [apiData, setApiData] = useState([]);
  const size = WindowResize();
  const { data, error, loading } = CallApi("https://dummyjson.com/products");
  // const {
  //   data: data1,
  //   error: error1,
  //   loading: loading1,
  // } = CallApi("https://jsonplaceholder.typicode.com/users");
  // useEffect(() => {
  //   fetch("https://dummyjson.com/products")
  //     .then((res) => res.json())
  //     .then((result) => setApiData(result.products));
  // }, []);
  // console.log(data1, error1, loading1, "sd");
  return (
    <div className="App">
      {loading ? (
        <h1>loading...</h1>
      ) : (
        <>
          <h1>Hello CodeSandbox</h1>
          <h2>Start editing to see some magic happen!</h2>
          <p>
            {size?.height} && {size?.width}
          </p>
          {/* <Counter1 /> */}
          {/* <ProductList products={apiData} /> */}
          <ProductList products={data && data?.products} />
          {/* <ProductList /> */}
          {/* <Timer /> */}
        </>
      )}
    </div>
  );
}
