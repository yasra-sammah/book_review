
import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

import {getBook, saveBooks, SaveWishList} from "../Pages/Utilities/LocalStore"
import { toast } from "react-toastify";



const Book = () => {

   const book = useLoaderData();
   
  
   
    const {id} = useParams();   
    const singelBook = book.find(book => book.id === parseInt(id));
    const {img, book_title,author,review_des, hashtag, number_of_pages,publiser,year_of_publising , rating} = singelBook;
    
   
   
   const handeBook = book=>{
      saveBooks(book)
   }

  const handleWishList = book =>{
  
      SaveWishList(book)
   
  
  }


  
   return (
       <div>
                <div className="container mx-auto my-10">
            <div className="flex flex-col gap-6 lg:flex-row">
                <div className="flex-1 justify-center items-center w-35.5 h-177.75 px-5 py-10 bg-gray-200 rounded-lg shadow-2xl">
                <img
                src={img}
                className="mx-auto mt-15 rounded-lg "
                />
                </div>
                <div className="flex-1">
                <h1 className="text-5xl font-bold">{book_title}</h1>
                <p className="py-2">
                   By: {author}
                </p>
                <hr className="my-2 border-dotted border-gray-400" />
                <p>Fiction</p>
                <hr className="my-2 border-dotted border-gray-400" />
                <p className="py-2">
                   <strong>Review:</strong> {review_des}
                </p>
               <div className="flex items-center  gap-4">
                <strong className="mb-3" >Tag:</strong>
                <button className="btn text-green-400 font-bold mb-3">{hashtag}</button>
               </div>
               <hr className="my-5 border-dotted border-gray-400" />
               <div className="grid grid-cols-2 justify-between  ">
                <div>
                 <p className="mb-3">
                 Number of Pages:
                 </p>
                 <p className="mb-3">
                    Publiser:
                 </p>
                 <p className="mb-3">
                    Year of Publishing:
                 </p>
                 <p className="mb-3">
                    Rating:
                 </p>
                </div>
                <div>
                    <p className="mb-3 font-bold">
                    {number_of_pages}
                    </p>
                    <p  className="mb-3 font-bold" > 
                    {publiser}
                    </p>
                    <p className="mb-3 font-bold">
                    {year_of_publising}
                    </p>
                    <p className="mb-3 font-bold">
                    {rating}
                    </p>
                </div>
               <div className="flex gap-4">
               <button onClick={()=>handeBook(singelBook)} className="btn btn-outline">Read</button>
                <button onClick={()=> handleWishList(singelBook)} className="btn btn-accent text-white">Wishlist</button>

                </div>
            </div>
            </div>
            </div>
       </div>
       </div>
    );
};


export default Book;