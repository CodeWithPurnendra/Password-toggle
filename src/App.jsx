import { useState, useRef } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Toggle() {
  const [isShow, setIsShow] = useState(false);
  const inputRef = useRef(null);

  const handleClick = () => {
    setIsShow(!isShow);
    inputRef.current.focus();
  };

  return (
    <div style={{ position: "relative", width: "250px" }}>
      <input
        type={isShow ? "text" : "password"}
        ref={inputRef}
        placeholder="Enter password"
        style={{ width: "100%", padding: "10px 10px 10px 10px" }}
        id="password"
        />

      <button
        onClick={handleClick}
        style={{
          position: "absolute",
          left: "228px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
        }}
        >
        {isShow ? <FiEyeOff /> : <FiEye />}
      </button>
    </div>
  );
}

export default Toggle;
