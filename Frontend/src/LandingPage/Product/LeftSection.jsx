import React from 'react';
import goggle from '../../media/googlePlayBadge.svg';
import app from '../../media/appstoreBadge.svg';

const LeftSection = ({ imageURL, title, description }) => {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 place-items-center gap-6">
        
        {/* Image */}
        <div>
          <img src={imageURL} alt="" className="w-full h-auto max-w-sm" />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-base">{description}</p>
          <ul className="list-none space-y-2">
            <li>
              <a href="" className="text-blue-600 hover:underline">
                Try demo <i className="fa-solid fa-arrow-right"></i>
              </a>
            </li>
            <li>
              <a href="" className="text-blue-600 hover:underline">
                Learn more <i className="fa-solid fa-arrow-right"></i>
              </a>
            </li>
          </ul>
          <div className="flex gap-3 mt-2">
            <img src={goggle} alt="Google Play Badge" className="h-10" />
            <img src={app} alt="App Store Badge" className="h-10" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeftSection;
