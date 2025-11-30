import Link from "next/link";
import { Users, Layers, Activity, FileText, ShieldAlert } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-800 bg-gray-900/50 flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <div className="flex items-center gap-2 font-bold text-xl text-red-500">
                        <ShieldAlert />
                        <span>GOD MODE</span>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                        <Activity size={20} />
                        Dashboard
                    </Link>
                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                        <Users size={20} />
                        User Control
                    </Link>
                    <Link href="/admin/pools" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                        <Layers size={20} />
                        Pool Manager
                    </Link>
                    <Link href="/admin/transactions" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
                        <FileText size={20} />
                        Transactions
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="text-xs text-gray-600 uppercase font-bold mb-2">System Status</div>
                    <div className="flex items-center gap-2 text-green-500 text-sm">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        Online
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
