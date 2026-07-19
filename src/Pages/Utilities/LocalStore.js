import {  toast } from 'react-toastify';
export const getBook = () =>{
    let books = []
    const localData = localStorage.getItem("findbook")
    if(localData){
        books = JSON.parse(localData)
    }
    return books
}
export const getWishList = () =>{
    let wishlist = []
    const localData = localStorage.getItem("wishlist")
    if(localData){
        wishlist = JSON.parse(localData)
    }
    return wishlist
}
// saveBooks

export const saveBooks = (book)=>{
   let readBook = getBook()

   const isAddded = readBook.find(b => b.id === book.id)
   if(isAddded){
    return toast.error("already added this book")
   } 

   let wishReadBook = getWishList()

   const isAddedWishBook = wishReadBook.find(b => b.id === book.id)
   if(isAddedWishBook){
    return toast.error("dont be added in wishlist because you read book")
   }
   readBook.push(book)
   localStorage.setItem("findbook" , JSON.stringify(readBook))
   return toast.success("add read list")
   

  
  
   
}




export const SaveWishList = (book)=>{
    // Wishlist এর data আনবে
  let wishlist = getWishList();

  // আগে wishlist এ আছে কিনা
  const wishlistExist = wishlist.find(b => b.id === book.id);

  if (wishlistExist) {
    return toast.error("Already in wishlist");
  }

  // Read List এর data আনবে
  let books = getBook();

  // আগে Read এ আছে কিনা
  const readExist = books.find(b => b.id === book.id);

  if (readExist) {
    return toast.success("Also added to Read List");
  }

  // Wishlist এ Add
  wishlist.push(book);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  // Read এও Add
  books.push(book);
  localStorage.setItem("findbook", JSON.stringify(books));

  toast.success("Added to Wishlist");
     

     

    
    
}