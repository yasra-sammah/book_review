import { useLoaderData } from "react-router";
import Hero from "./Hero";
import Books from "../Components/Books";


const Home = () => {
    const books = useLoaderData();
  
    return (
        <div>
           <div>
            <Hero></Hero>
            <h2 className="text-4xl font-bold text-center my-10">Books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-10">
            {
                books.map(book => <Books
                key={book.id}
                books={book}
                ></Books>)
            }
            </div>
           </div>
         
        </div>
    );
};

export default Home;