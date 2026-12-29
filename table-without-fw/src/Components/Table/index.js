import "./index.css";

const Tables = ({ header, data, sort }) => {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tableStyles">
        <thead>
          <tr>
            {header.map((ele) => {
              return (
                <th key={ele?.id}>
                  <span
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  >
                    {ele?.id}
                    {"  "}
                    <span
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        marginLeft: "5px"
                      }}
                    >
                      <span
                        onClick={(e) => sort(ele, e)}
                        style={{ cursor: "pointer" }}
                      >
                        up
                      </span>
                      <span
                        onClick={(e) => sort(ele, e)}
                        style={{ cursor: "pointer" }}
                      >
                        down
                      </span>
                    </span>
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data?.map((ele, index) => {
            return (
              <tr key={ele?.name}>
                {/* <td>{ele?.id}</td> */}
                <td>{ele?.name}</td>
                <td>{ele?.age}</td>
              </tr>
            );
          })}
          {data?.length === 0 ? (
            <tr>
              <td colSpan="2">no Data to display</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};
export default Tables;
