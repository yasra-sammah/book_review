import { Link, useLoaderData, useNavigation } from "react-router";
import "./Books.css";
import { CiStar } from "react-icons/ci";
import Loader from "./Loader";



const Books = ({ books }) => {
   const {id,img , book_title, author , hashtag} = books; 
  
   const navigation = useNavigation()
   if(navigation.state === "loading") return <Loader></Loader>
  
   
    return (
        <Link to={`/books/${id}`} className="hover:scale-105 transition-transform duration-300 mb-10 ">
            
        <div className="max-w-sm h-130.5 p-6 rounded-md shadow-md dark:bg-gray-50 dark:text-gray-900">
               <div className="bg-gray-200 p-10 rounded-lg">
               <img src={img} alt="" className="object-cover object-center w-122.5 rounded-md h-40 dark:bg-gray-500" />
               </div>
                <div className="mt-6 mb-2">
                 <button className="btn text-green-400 font-bold mb-4">{hashtag}</button>
                    <h2 className="text-xl font-semibold tracking-wide">{book_title}</h2>
                </div>
                <p className="dark:text-gray-800">By:{author}</p>
                <hr className="my-4 border-dotted border-gray-400" />
                <div className="flex justify-between items-center">
                    <p>
                        Fiction 
                    </p>
                    <div className="flex items-center gap-1">
                        <p>5.00</p>
                        <CiStar className="inline text-black" />
                       
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Books;