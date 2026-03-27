import React from "react";
import article from "./assets/fonts/images/illustration-article.svg";
import avatar from './assets/fonts/images/image-avatar.webp'
function BlogCard() {
  return (
    <div className="w-[384px] border h-[522px] rounded-xl flex items-center bg-white flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="w-[326px] h-[200px] rounded-lg mt-6 ">
        <img src={article} alt="Article" />
        <div className="bg-sYellow rounded flex justify-center w-[82px] my-4 border border-black outline-1 p-1">
         <p className="text-preset-3bold ">Learning</p>
        </div>
        <div className="my-4">
            <p className="text-preset2 text-gray-950">Published 21 Dec 2023</p>
        </div>
        <div className="my-4">
         <h1 className="text-preset-1">HTML & CSS foundations</h1>
        </div>
        <div className="my-4">
            <p className="text-preset2 w-auto h-auto break-words text-gray-950">These languages are the backbone of every website, defining structure, content and presentation.</p>
         </div>
         <div className="my-4">
          <div className="overflow-hidden rounded-full flex flex-row"> 
           <img src={avatar} className="w-10 mr-2" alt="" />
           <span className="mt-3 text-preset-3bold">Greg Hooper</span>
          </div>
         </div>
      </div>
    </div>
  );
}

export default BlogCard;
