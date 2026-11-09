import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <div>
            <h1>Welcome to Holidaze</h1>
            <nav>
                <ul>
                    <li>
                        <Link to="/venues">View Venues</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}