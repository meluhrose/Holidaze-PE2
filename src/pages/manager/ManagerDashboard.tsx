import { useAuth } from "../../context/AuthContext";

export default function ManagerDashboard() {
    const { user } = useAuth();

    return (
        <div>
            <h1>Manager Dashboard</h1>
            {user && <p>Welcome, {user.name}</p>}
        </div>
    );
}