import img1 from "./../assets/Frame.png"
import img2 from "./../assets/Vector.png"
import { CiLocationOn } from "react-icons/ci";
const FirstWishList = ({wishList}) => {
    const {book_title , img , author, hashtag , number_of_pages , publiser , year_of_publising ,rating} = wishList
    return (
        <div>
             <div className=" mt-10 max-w-7xl border p-6 rounded-lg border-gray-200 mb-4">
              <div className=" flex lg:flex-row gap-6">
                <div className="border-none px-10 py-10 bg-gray-100 rounded-xl ">
                <img
                  src={img}
                  className="w-32.5 h-43 rounded-lg shadow-2xl"
                />
                </div>
                <div>
                  <h1 className="text-5xl font-bold">{book_title}</h1>
                  <p className="py-1 text-[#131313] font-semibold">
                    By: {author}
                  </p>
                  <div className="flex gap-5">
                  <strong className="mr-2">Tag: </strong>
                  <button className="btn text-green-400 font-bold mb-3 " >{hashtag }
                  </button>
                   <div className="flex justify-center gap-2 mt-2">
                   <CiLocationOn size={20}></CiLocationOn>
                    <p className="text-gray-600">Year of Publishing: {year_of_publising}</p>
                   </div>
                  
                  </div>
            
                  <div className="flex gap-6 items-center mb-7">
                 <div className="flex gap-2">
                 <img src={img1} alt="" />
                    <p className="text-gray-600 ">Publiser:  {publiser}</p>
                 </div>
                    <div className="flex gap-2">
                      <img src={img2} alt="" />
                      <p className="text-gray-600 ">Pages: {number_of_pages}</p>
                    </div>
                   </div>
                   <hr className="my-2 w-217  text-gray-400 mb-10" />
                 <button className="btn rounded-2xl text-[#328EFF] mr-4">Category: Classic</button>
                 <button className="btn rounded-2xl text-[#FFAC33] mr-4">Rating: {rating}</button>
            
                  <button className="btn btn-success rounded-2xl text-white">View Detail</button>
                </div>
              </div>
            </div>
        </div>
    );
};

export default FirstWishList;