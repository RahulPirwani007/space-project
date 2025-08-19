import React from "react";
import { useNavigate } from "react-router-dom";

const RocketLaunch = () => {
  const navigate = useNavigate();

  const handleLaunch = () => {
    setTimeout(() => {
      navigate("/galaxy");
    }, 1500);
  };

  return (
    <div className="relative w-full h-screen bg-black">
      <iframe
        src="https://my.spline.design/rocketstylev2-Rc70hrtJcPbSVeFIYDJQhaMT/"
        frameborder="0"
        width="100%"
        height="100%"
      ></iframe>

      <div className="absolute bottom-10 w-full flex justify-center z-10">
        <button
          onClick={handleLaunch}
          className="px-6 py-3 bg-[#0092D5] text-white font-bold rounded hover:bg-[#36C0F8] cursor-pointer"
        >
          Launch Rocket 🚀
        </button>
      </div>
    </div>
  );
};

export default RocketLaunch;
