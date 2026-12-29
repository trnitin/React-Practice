import "./styles.css";
import Table from "./Components/Table";
import { requestsNew } from "./Mocks/user";
import { useState, useEffect, useCallback } from "react";

const headers = [
  { id: "name" },
  { id: "age" },
  // { id: "id" },
  // { id: "asd" },
  // { id: "asc" },
  // { id: "lkj" },
  // { id: "ryu" },
  // { id: "asd" },
  // { id: "asc" }
];

export default function App() {
  const [tableData, setTableData] = useState([]);
  const [pageStart, setPageStart] = useState(0);
  const [pageEnd, setPageEnd] = useState(10);
  const [inputVal, setInputVal] = useState("");
  const [deb, setDeb] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setTableData(requestsNew);
    }, 3000);
  }, []);

  const pageLimit = 10;
  const pageCount = Math.ceil(tableData?.length / pageLimit);
  const pagesArr = [];
  for (let i = 0; i < pageCount; i++) {
    pagesArr.push(i + 1);
  }

  const sortSelect = (ele, direction) => {
    setPageStart(0);
    setPageEnd(10);
    let newData = [...tableData].sort((a, b) => {
      let x, y;
      if (ele?.id === "age") {
        x = Number(a[ele?.id]);
        y = Number(b[ele?.id]);
      } else {
        x = a[ele?.id]?.toLowerCase();
        y = b[ele?.id]?.toLowerCase();
      }

      if (direction.target.textContent === "up") {
        if (x < y) {
          return -1;
        }
        if (x > y) {
          return 1;
        }
        return 0;
      }
      if (direction.target.textContent === "down") {
        if (x > y) {
          return -1;
        }
        if (x < y) {
          return 1;
        }
        return 0;
      }
    });
    setTableData(newData);
  };

  const changePage = (ele) => {
    const num = Number(ele) - 1;
    setPageStart(num * 10);
    setPageEnd(num * 10 + 10);
  };

  const debounce = (cb, del) => {
    let timer;
    return function (...args) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        cb(...args);
      }, del);
    };
  };

  const makeDeb = useCallback(
    debounce(() => setDeb(true), 2000),
    []
  );
  const changeInput = (ele) => {
    setInputVal(ele.target.value);
    if (ele.target.value?.length > 0) {
      makeDeb();
    } else {
      setTableData(requestsNew);
    }
  };

  useEffect(() => {
    if (deb === true) {
      // const valArr = [];
      // console.log(tableData);
      // let newArr = [...tableData].filter((ele) => {
      //   return Object.values(ele)
      //     ?.map((elem) => {
      //       return elem ? elem?.toString().toLowerCase() : elem;
      //     })
      //     .filter((item) => {
      //       if (
      //         item &&
      //         item?.indexOf(inputVal.toString().toLowerCase()) > -1 &&
      //         !valArr.includes(ele)
      //       ) {
      //         valArr.push(ele);
      //         return ele;
      //       }
      //     });
      // });

      let newArr = [...tableData].filter((ele) => {
        const input = inputVal.toString().toLowerCase();
        return (
          ele?.name.toLowerCase().includes(input) ||
          ele?.age?.toString().toLowerCase().includes(input)
        );
      });
      // console.log(valArr, "valArr");
      setTableData(newArr);
      setPageStart(0);
      setPageEnd(10);
    }
    setDeb(false);
  }, [deb]);

  return (
    <div className="App">
      <input type="search" onChange={changeInput} value={inputVal} />
      <br /> <br />
      <Table
        header={headers}
        data={tableData.slice(pageStart, pageEnd)}
        sort={sortSelect}
      />
      <div>
        {pagesArr
          // ?.slice(
          //   Math.floor(pageStart / 10) > 0 && Math.floor(pageStart / 10) <= 5
          //     ? Math.floor(pageStart / 10) - 1
          //     : Math.floor(pageStart / 10) > 0 &&
          //       Math.floor(pageStart / 10) >= 5
          //     ? 5
          //     : 0,
          //   Math.floor(pageStart / 10) > 0 && Math.floor(pageStart / 10) <= 5
          //     ? Math.floor(pageStart / 10) + 4
          //     : Math.floor(pageStart / 10) + 5
          // )
          .map((ele) => {
            return (
              <button
                key={ele}
                onClick={() => changePage(ele)}
                className={
                  pageStart === (Number(ele) - 1) * 10
                    ? "paginationButtons active"
                    : "paginationButtons"
                }
              >
                {ele}
              </button>
            );
          })}
      </div>
    </div>
  );
}
