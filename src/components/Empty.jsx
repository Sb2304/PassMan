import React from "react";
import empty from "../assets/empty_bg.png";

const Empty = () => {
  return (
    <div className="flex justify-center relative">
      <img className="w-full max-w-sm" src={empty} alt="empty" />
      <h3 className="absolute bottom-0 font-semibold text-purple-900 text-lg">
        No passwords saved yet...
      </h3>
    </div>
  );
};

export default Empty;
