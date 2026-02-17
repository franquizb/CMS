import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Users() {
    const [users, setUsers] = useState<any[]>([]);

    const fetchUsers = async () => {
        try {
            const res = await fetch("/api/users");
            const data = await res.json();
            setUsers(data);
        } catch (error) {
            console.error("Error loading users:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const deleteUser = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`/api/users/${id}`, { method: "DELETE" });
            fetchUsers();
        } catch (error) {
            console.error("Error deleting user:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
                    <Link to="/users/new" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                        Create New User
                    </Link>
                </div>

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <ul className="divide-y divide-gray-200">
                        {users.map((user) => (
                            <li key={user.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                                <div>
                                    <div className="text-sm font-medium text-indigo-600">{user.name}</div>
                                    <div className="text-sm text-gray-500">{user.email}</div>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        {user.role}
                                    </span>
                                </div>
                                <div className="flex space-x-4">
                                    <Link to={`/users/${user.id}/edit`} className="text-indigo-600 hover:text-indigo-900 font-medium">
                                        Edit
                                    </Link>
                                    <button onClick={() => deleteUser(user.id)} className="text-red-600 hover:text-red-900 font-medium">
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-4">
                    <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
                        &larr; Back to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
