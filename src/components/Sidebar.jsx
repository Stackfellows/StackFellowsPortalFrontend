import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  LogOut,
  ChevronRight,
  BookOpen,
  Receipt,
  BarChart3,
  Layers,
  FileText,
  User,
  X,
  CheckCircle,
  MessageSquare,
  Lightbulb,
  Bell,
  Wallet,
  Coins,
} from "lucide-react";
import { cn } from "../utils/cn";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "admin";

  const adminMenuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: Users, label: "Students", path: "/admin/students" },
    { icon: Bell, label: "Notifications", path: "/admin/notifications" },
    { icon: CalendarCheck, label: "Attendance", path: "/admin/attendance" },
    {
      icon: FileText,
      label: "Att. Reports",
      path: "/admin/attendance-reports",
    },
    { icon: BookOpen, label: "Courses", path: "/admin/courses" },
    { icon: Layers, label: "Batches", path: "/admin/batches" },
    { icon: Receipt, label: "Challans", path: "/admin/challans" },
    { icon: FileText, label: "Assignments", path: "/admin/assignments" },
    { icon: CheckCircle, label: "Submissions", path: "/admin/submissions" },
    { icon: Wallet, label: "Accounting", path: "/admin/expenses" },
    { icon: Coins, label: "Fee Ledger", path: "/admin/fees" },
    { icon: BarChart3, label: "Reports", path: "/admin/reports" },
    { icon: MessageSquare, label: "Reviews", path: "/admin/reviews" },
    { icon: Lightbulb, label: "Problems", path: "/admin/problems" },
  ];

  const studentMenuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/student/dashboard" },
    { icon: Bell, label: "Notifications", path: "/student/notifications" },
    { icon: FileText, label: "Assignments", path: "/student/assignments" },
    { icon: CalendarCheck, label: "Attendance", path: "/student/attendance" },
    { icon: User, label: "My Profile", path: "/student/profile" },
  ];

  const menuItems = role === "student" ? studentMenuItems : adminMenuItems;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <aside
      className={cn(
        "bg-white border-r border-gray-100 flex flex-col h-screen fixed lg:sticky top-0 z-50 transition-all duration-500 w-64 lg:translate-x-0 shrink-0",
        isOpen
          ? "translate-x-0 shadow-[0_0_50px_rgba(0,0,0,0.15)]"
          : "-translate-x-full",
      )}
    >
      <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100 italic">
            <img
              src="/stack-svg.png"
              alt="Stack Fellows Logo"
              className="h-8 w-auto"
            />
          </div>
        </div>
        <button
          onClick={() => setIsOpen && setIsOpen(false)}
          className="p-2 rounded-xl hover:bg-slate-50 lg:hidden text-slate-400 hover:text-indigo-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto w-full">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen && setIsOpen(false)}
              className={cn(
                "flex items-center justify-between p-3 rounded-xl transition-all duration-300 group",
                isActive
                  ? "bg-linear-to-r from-purple-600 to-pink-500 text-white shadow-lg"
                  : "text-gray-600 hover:bg-purple-50 hover:text-purple-600",
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon
                  className={cn(
                    "w-5 h-5",
                    isActive ? "text-white" : "group-hover:text-purple-600",
                  )}
                />
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-50 bg-white sticky bottom-0 z-10">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center lg:justify-start gap-3 w-full p-3 text-red-600 hover:bg-red-50 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium lg:block">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
