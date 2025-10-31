import React, { useState } from 'react'
import { bannerImg } from "../../assets/index";

const RightBanner = () => {
  const [imageError, setImageError] = useState(false);
  
  const handleImageError = () => {
    console.log("Profile image failed to load");
    setImageError(true);
  };

  return (
    <div className="w-full lgl:w-1/2 flex justify-center items-center relative">
      {/* Make the banner image circular and focus on face/shoulders */}
      {imageError ? (
        <div className="w-[250px] h-[250px] lgl:w-[350px] lgl:h-[350px] z-10 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-500">Image not available</span>
        </div>
      ) : (
        <img
          className="w-[250px] h-[250px] lgl:w-[350px] lgl:h-[350px] z-10 rounded-full object-cover object-center"
          src={bannerImg}
          alt="bannerImg"
          onError={handleImageError}
        />
      )}
      {/* Removed the shadow-like rectangular element below the profile picture */}
    </div>
  );
}

export default RightBanner