import { Link } from "react-router-dom";
import { useAuth } from "../auth/UseAuth";
import { useNavigate } from "react-router-dom";

export default function AccountButton() {
    const {user, logoutUser} = useAuth();
    const nav = useNavigate();

    const handleLogout = () => {
        nav("/");
        logoutUser();
        console.log("logged user out")
    }

    return (
        <div className="relative">
            {!user ? 
                <Link
                    to="/auth"
                    className="inline-block text-xl font-semibold text-white bg-black rounded-md py-2 px-12 hover:bg-gray-800 active:bg-gray-700 transition-colors"
                >
                    Login
                </Link> :
                <>
                    <div className="relative inline-block">

                        {/* This needs to go to the account page from now on */}
                        <button 
                            onClick={() => {nav("/me")}}
                            className={`inline-block text-xl rounded-md font-semibold text-white bg-black py-2 px-12 hover:bg-gray-800 active:bg-gray-700 transition-colors`}
                        >
                            {user.username}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="text-xl font-semibold text-gray-800 active:text-gray-700 hover:border-b-2 transition-colors pl-8"
                        >
                            Logout
                        </button>
                    </div>
                </>
            }
        </div>
    );
}