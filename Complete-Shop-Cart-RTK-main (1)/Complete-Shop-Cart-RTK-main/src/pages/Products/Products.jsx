import { useEffect, useState, useCallback, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getData, addData } from "./ProductSlice";
import useApi from "../../hooks/useApi";
import usePaginate from "../../hooks/usePaginate";
import useCart from "../../hooks/useCart";

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const count = useSelector((state) => state.products.count);
  const [selectedFilter, setSelectedFilter] = useState("");
  const [productData, setProductData] = useState([]);
  const [sortData, setSortData] = useState("");
  const { data, error, loading } = useApi(
    "https://dummyjson.com/products?limit=200"
  );
  const { skip, limit, pageNums, setActivePage, activePage } = usePaginate(
    productData?.length,
    12
  );
  const { addToCart, removeFromCart, cart } = useCart();

  useEffect(() => {
    if (!loading) {
      dispatch(getData());
    }
    if (!loading && data) {
      dispatch(addData(data));
    }
  }, [loading, data]);

  useEffect(() => {
    setProductData(products);
  }, [products]);

  const navigate = useNavigate();

  const navigateToDetail = (ele) => {
    navigate(`/products/${ele}`);
  };

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((item) => item?.category)));
  }, [products]);

  //   console.log(categories);

  const setFilter = useCallback(
    (category, ele) => {
      //   setSortData("");
      if (selectedFilter == ele) {
        setSelectedFilter("");
        setProductData(products);
      } else {
        setSelectedFilter(ele);
        const filteredProducts = products.filter(
          (item) => item.category === ele
        );
        setProductData(filteredProducts);
      }
    },
    [selectedFilter]
  );

  const sortMethod = useCallback(
    (ele) => {
      console.log(ele.target.value, "As");
      if (ele.target.value == "") {
        setSortData("");
        setProductData(products);
      } else {
        setSortData(ele?.target.value);
      }
    },
    [sortData]
  );

  useEffect(() => {
    if (!sortData) return;

    let sortedProducts = [...productData]; // avoid mutating original

    switch (sortData) {
      case "price+":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;

      case "price-":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;

      case "discount+":
        sortedProducts.sort(
          (a, b) => a.discountPercentage - b.discountPercentage
        );
        break;

      case "discount-":
        sortedProducts.sort(
          (a, b) => b.discountPercentage - a.discountPercentage
        );
        break;

      default:
        break;
    }

    setProductData(sortedProducts);
  }, [sortData, products]);

  return (
    <>
      <h1>Products</h1>
      <div style={{ display: "flex", boxSizing: "border-box" }}>
        <div style={{ width: "29%", boxSizing: "border-box" }}>
          <h1>Categories</h1>
          <div
            style={{
              //   height: "150px",
              width: "90%",
              //   overflowY: "scroll",
              margin: "2%",
              display: "flex",
              flexWrap: "wrap",
              gap: "2px",
            }}
          >
            {categories?.map((ele) => {
              return (
                <div
                  onClick={() => setFilter("category", ele)}
                  style={{
                    border: "1px solid lightblue",
                    borderRadius: "10%",
                    padding: "10px",
                    backgroundColor:
                      selectedFilter == ele ? "lightblue" : "white",
                  }}
                >
                  {ele}
                </div>
              );
            })}
          </div>
          <h1>SortBy</h1>
          <div>
            <select
              value={sortData}
              onChange={sortMethod}
              style={{ padding: "10px", borderRadius: "10px" }}
            >
              <option value=""></option>
              <option value="price-">price high-to-low</option>
              <option value="price+">price low to High</option>
              <option value="discount+">discount high-to-low</option>
              <option value="discount-">discount low to High</option>
            </select>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
            alignItems: "center",
            width: "70%",
          }}
        >
          {productData?.slice(skip, limit).map((ele) => {
            let present = cart.find((item) => item.id == ele?.id);
            return (
              <div
                key={ele?.id}
                style={{
                  width: "300px",
                  height: "450px",
                  borderRadius: "10%",
                  gap: "10px",
                  flex: "20%",
                  boxShadow: "1px 2px 1px 2px silver",
                  boxSizing: "border-box",
                  padding: "10px",
                  cursor: "pointer",
                }}
                onClick={() => navigateToDetail(ele?.id)}
              >
                <img
                  src={ele.thumbnail}
                  alt={ele?.title}
                  width="350px"
                  height="350px"
                />
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <h1
                    style={{
                      fontSize: "16px",
                      padding: "0px",
                      // flex: "80%",
                    }}
                  >
                    {ele?.title}
                  </h1>
                  <h1
                    style={{
                      fontSize: "16px",
                      padding: "0px",
                    }}
                  >
                    {ele.price}
                  </h1>
                </div>
                <div style={{ textAlign: "center" }}>
                  {present?.quantity > 0 ? (
                    <div>
                      <button onClick={(event) => removeFromCart(event, ele)}>
                        -
                      </button>{" "}
                      {present?.quantity}{" "}
                      <button onClick={(event) => addToCart(event, ele)}>
                        +
                      </button>
                    </div>
                  ) : (
                    <button onClick={(event) => addToCart(event, ele)}>
                      cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          <div
            style={{
              textAlign: "center",
              padding: "10px",
              display: "flex",
              justifyContent: "center",
              gap: "5px",
              width: "100%",
            }}
          >
            {pageNums.map((ele) => {
              return (
                <button
                  key={ele}
                  onClick={() => setActivePage(ele)}
                  style={{
                    backgroundColor: ele === activePage ? "black" : "white",
                    color: ele !== activePage ? "black" : "white",
                  }}
                >
                  {ele + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
