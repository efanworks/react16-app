import { lazy, useState, Suspense } from "react";
import _ from "lodash";
import "./index.css";

const Greeting = lazy(() =>
  import(/* webpackChunkName: "Greeting" */ "./components/greeting/index.jsx")
);

export default function Employee() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("handle employee click: ", _.floor(count + 1));
    setCount(count + 1);
  };

  return (
    <>
      <div className="mf-employee-app">
        employee-app
        <button onClick={handleClick}>{count}</button>
        <Suspense fallback={<div>loading</div>}>
          <Greeting />
        </Suspense>
      </div>
    </>
  );
}
