import { useState } from "react";

const Box = ({ children }) => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <div className="box">
      <button
        className="btn-toggle"
        role="button"
        onClick={() => setIsHidden((pre) => !pre)}
      >
        {isHidden ? "+" : "–"}
      </button>
      {!isHidden ? children : null}
    </div>
  );
};

export default Box;
