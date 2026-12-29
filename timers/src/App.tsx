import "./styles.css";
// import StopWatch from "./stopWatch";
import Timer from "./Timer";
import TimedHOC from "./TimedHoc";
export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      {/* <StopWatch /> */}
      {/* <TimedHOC /> */}
      <Timer />
    </div>
  );
}

// Array.prototype.customFilter = function(cb){
//   let newArr = [];
//   for(i=0;i<arr.length;i++){
//       if(cb(arr[i])){
//            newArr.push(arr[i])
//       }
//   }
//   return newArr
// }

// let arr = [1,2,3,4];
// console.log(arr.customFilter((ele) => ele%2 === 0));

// stopwatch which time passed in sec and milisec. 07.33,
// two  button start , pause.
// when you click start the timer starts if timer is tunning nothing happens  , pause should be pause the pause the timer
// its should be an HOC
