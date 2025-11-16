import React from 'react'

const RightSection = ({ imageURL, title, description, text }) => {
  return (
    <div className="flex justify-center items-center py-10 px-4 mx-auto md:mx-15 lg:mx-25">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 place-items-center gap-6">
          
          {/* Content */}
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="text-base">{description}</p>
            <ul className="list-none space-y-2">
              <li>
                <a href="" className="text-blue-600 hover:underline">
                  {text}<i className="fa-solid fa-arrow-right"></i>
                </a>
              </li>
            </ul>
          </div>

          {/* Image */}
          <div>
            <img src={imageURL} alt="" className="w-full h-auto max-w-sm" />
          </div>

        </div>
      </div>
    </div>
  );
};




export default RightSection

