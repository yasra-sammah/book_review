import {PacmanLoader} from 'react-spinners'

const Loader = () => {
    return (
        <div className='flex justify-center items-center min-h-screen'>
            <PacmanLoader size={20} color='green'></PacmanLoader>
        </div>
    );
};

export default Loader;