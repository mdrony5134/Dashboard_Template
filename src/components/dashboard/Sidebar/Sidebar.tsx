"use client";

import logo from "@/assets/amzaSide.png";
import { logOut } from "@/redux/ReduxFunction";

import Cookies from "js-cookie";
import {
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface SidebarProps {
  onCloseClick?: () => void;
}

const Sidebar = ({ onCloseClick }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  // Get user data from Redux store

  // All possible menu items
  const allMenuItems = [
    {
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
    },
    {
      href: "/admin/orders",
      icon: FileText,
      label: "Order List",
    },
    {
      href: "/admin/products",
      icon: Package,
      label: "Products",
    },
    {
      href: "/admin/users",
      icon: Users,
      label: "User Management",
    },
    {
      href: "/admin/payments",
      icon: CreditCard,
      label: "Payment History",
    },
    {
      href: "/admin/staff-management",
      icon: CreditCard,
      label: "Staff Management",
    },
    {
      href: "/admin/location-management",
      icon: CreditCard,
      label: "Location Management",
    },
    {
      href: "/admin/doctor-management",
      icon: CreditCard,
      label: "Doctor Management",
    },
    {
      href: "/admin/settings",
      icon: Settings,
      label: "Settings",
    },
  ];

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/select-role");
    logOut();
  };

  return (
    <div className="relative">
      <aside className="w-full lg:w-72 h-screen bg-white flex flex-col">
        <button
          onClick={onCloseClick}
          className="absolute top-4 right-4 lg:hidden p-2 rounded-md hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo Section */}
        <div className="p-6">
          <div className="flex items-center justify-center">
            <Image className="w-[166px] object-contain" src={logo} alt="logo" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {allMenuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <li key={index}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base transition-colors ${
                      isActive
                        ? "bg-primary text-white font-medium"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                    onClick={onCloseClick}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
