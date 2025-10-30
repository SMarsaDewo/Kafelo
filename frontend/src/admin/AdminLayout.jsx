import Sidebar from "./Sidebar";

export default function AdminLayout({ children }) {
    return (
        <div className="flex">
            <Sidebar />
            <main className="ml-64 p-10 w-full min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
                {children}
            </main>
        </div>
    );
}
