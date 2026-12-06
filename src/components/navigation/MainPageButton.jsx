import { Link } from "react-router-dom";

export default function MainPageButton() {
    return (
        <Link
            to='/'
        >
            <h1 className="text-2xl font-bold text-gray-800 hover:border-b-2 border-gray-800">Stable Reserve</h1>
        </Link>
    );
}