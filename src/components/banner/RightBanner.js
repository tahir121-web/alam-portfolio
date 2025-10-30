import React from 'react'
import { bannerImg } from "../../assets/index";

const RightBanner = () => {
  return (
    <div className="w-full lgl:w-1/2 flex justify-center items-center relative">
      {/* Make the banner image circular and focus on face/shoulders */}
      <img
        className="w-[250px] h-[250px] lgl:w-[350px] lgl:h-[350px] z-10 rounded-full object-cover object-center"
        src={bannerImg}
        alt="bannerImg"
      />
      {/* Removed the shadow-like rectangular element below the profile picture */}
    </div>
  );
}

export default RightBanner