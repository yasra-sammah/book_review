import { useState } from "react";
import { Link, Outlet } from "react-router";


const ListedBooks = () => {
    const [readBook , setReadBook]= useState(0)
    
    return<>
     <div>
        <h2 className="font-bold w-full text-center mt-10 py-6 text-2xl bg-gray-200 rounded-2xl mb-6">Books</h2>
        <div className="flex justify-center">
        <div className="dropdown dropdown-start">
            <div tabIndex={0} role="button" className="btn m-1 text-white font-bold bg-green-500">Sort By ⬇️</div>
            <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                <Link to = " ">Read Books</Link>
                <Link to = "">Wish List</Link>
            </ul>
            </div>
        </div>
        < div className="flex items-center -mx-4 overflow-x-auto overflow-y-hidden flex-nowrap dark:bg-gray-100 dark:text-gray-400 w-full  ">
	
    <Link onClick={()=> setReadBook(0)}
    to = {""} 
    className={`flex items-center shrink-0 px-5 py-3 space-x-2  ${readBook === 0 ? "border border-b-0": "border-b "} dark:border-gray-300 dark:text-gray-600 rounded-xs `}>
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
			<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
		</svg> 
		<span>Read Book</span>
	</Link>
  
    <Link onClick={()=> setReadBook(1) }
    to = {`wishlist`}
     className={`flex items-center shrink-0 px-5 py-3 space-x-2 ${ readBook === 1 ? "border border-b-0": "border-b "} dark:border-gray-200 dark:text-gray-500`}>
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
			<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
			<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
		</svg>
		<span>Wish List</span>
	</Link>
    <hr className="w-full border-gray-800 mt-12" />
	
	
</div>
     </div>
     <Outlet></Outlet>
    </>
}

export default ListedBooks;