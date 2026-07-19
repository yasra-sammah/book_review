import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { getBook } from "../Pages/Utilities/LocalStore";
import Books from "./Books";
import FirstBook from "./FirstBook";
import WishList from "./WishList";
import { toast } from "react-toastify";


const ReadBook = () => {
 

  

  const [readBooks , setReadBooks] = useState([])
  useEffect(()=>{
    const showBook = getBook()
    console.log(showBook)
    setReadBooks(showBook)
  },[])




    return (
      <div>
       {
        readBooks.map(book => <FirstBook book = {book} key={book.id}></FirstBook>)
       }
      </div>
    );
};

export default ReadBook;