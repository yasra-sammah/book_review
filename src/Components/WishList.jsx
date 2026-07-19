import { useEffect, useState } from "react";
import { getBook } from "../Pages/Utilities/LocalStore";
import FirstWishList from "./FirstWishList";


const WishList = () => {
    const [wishLists , setWishList] = useState([])

    useEffect(()=>{
        const getWhislist = getBook()
        setWishList(getWhislist)
    },[])
    return (
        <div>
          {
            wishLists.map(wishList => <FirstWishList key={wishList.id} wishList = {wishList}></FirstWishList>)
          }
        </div>
    );
};

export default WishList;