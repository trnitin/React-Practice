import { useState, useEffect } from "react";
import ProductCard from "./productCard";

export interface productProps {
  availabilityStatus?: string;
  title: string;
  price: string;
  thumbnail: string;
  // availabilityStatus: string;
  // status?: string;
}

type product = {
  products: Array<productProps>;
};
const ProductList = ({ products }: product) => {
  // const [data, setData] = useState<Array<productProps>>([]);
  // useEffect(() => {
  //   fetch("https://dummyjson.com/products")
  //     .then((res) => res.json())
  //     .then((result) => setData(result.products));
  // }, []);
  const [pageStart, setPageStart] = useState(0);
  // const [pageEnd, setPageEnd] = useState(10);
  const pages: number[] = [];
  let pageNos = Math.ceil(products?.length / 10);
  for (let i = 0; i < pageNos; i++) {
    pages.push(i);
  }

  const pageChange = (activePage: number) => {
    setTimeout(() => {
      window.scrollTo({ top: 150, behavior: "smooth" });
    }, 200);
    console.log(activePage, "sdasa");
    setPageStart(activePage * 10);
  };
  return (
    <div>
      <h1>product list</h1>
      <h2>asd frhi</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          margin: "10px",
        }}
      >
        {products
          ?.slice(pageStart, pageStart + 10)
          ?.map((ele: productProps) => {
            return (
              <ProductCard
                title={ele?.title}
                thumbnail={ele?.thumbnail}
                price={ele?.price}
                availabilityStatus={ele?.availabilityStatus}
              />
            );
          })}
      </div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {pages.map((ele) => {
          return (
            <button
              onClick={() => pageChange(ele)}
              style={{
                padding: "10px",
                backgroundColor: pageStart / 10 === ele ? "lightblue" : "",
              }}
              disabled={
                (pageStart / 10 == pages[0] ||
                  pageStart / 10 == pages[pages.length - 1]) &&
                pageStart / 10 == ele
                  ? true
                  : false
              }
            >
              {ele + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default ProductList;
