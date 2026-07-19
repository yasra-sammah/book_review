import { Link } from "react-router";
import Cover from "../assets/coverImg.png"
const Hero = () => {
    return (
        <div className="hero bg-base-200  max-w-7xl mx-auto rounded-lg  p-10 mt-10">
  <div className="hero-content flex-col lg:flex-row-reverse justify-between  gap-20">
	<img src={Cover} className="max-w-sm rounded-lg " />
	<div className="text-center lg:text-left ">
	  <h1 className="text-5xl font-semibold mb-10 ">Books to freshen up <br></br> your bookshelf</h1>
	 
	  <Link to={"/listedbooks"} className="btn btn-success text-white font-bold">View The List</Link>
	</div>
  </div>
</div>


	

        
    );
};

export default Hero;