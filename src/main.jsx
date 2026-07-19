import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router';
import ReactDOM from 'react-dom/client';
import Mainlayouts from './Pages/Mainlayouts.jsx';
import Home from './Pages/Home.jsx';
import ListedBooks from './Pages/ListedBooks.jsx';
import PagesToRead from './Pages/PagesToRead.jsx';
import Book from './Components/Book.jsx';
import ReadBook from './Components/ReadBook.jsx';
import WishList from './Components/WishList.jsx';
import { ToastContainer, toast } from 'react-toastify';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Mainlayouts></Mainlayouts>,
    children: [
      {
        path: '/',
        element: <Home></Home>,
        loader: ()=> fetch("/data.json")
      },
       {
        path: '/books/:id',
        element: <Book></Book>,
        loader: ()=> fetch("/data.json")
       
       },
      {
        path: '/listedbooks',
        element: <ListedBooks></ListedBooks>,
        children:[
          {
            index: true,
            element:<ReadBook></ReadBook>
          

          },
          {
            path: "wishlist",
            element:<WishList></WishList>
          }
        ]
      },
      {
        path: '/pagestoread',
        element:<PagesToRead></PagesToRead>
      }
    ]
  }
]);
ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}></RouterProvider>
    <ToastContainer></ToastContainer>
    {/* <App /> */}
  </StrictMode>,
)
