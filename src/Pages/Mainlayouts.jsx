import { Outlet } from "react-router";
import Nav from "../Components/Nav";

const Mainlayouts = () => {
    return (
        <div className="max-w-7xl mx-auto">
            <Nav></Nav>
            <Outlet></Outlet>
        </div>
    );
};

export default Mainlayouts;