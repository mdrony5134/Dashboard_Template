"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthLayout from "./AuthLayout";

interface RoleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}

const RoleCard: React.FC<RoleCardProps> = ({
  title,
  description,
  icon,
  isSelected,
  onClick,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300
        ${
          isSelected
            ? "border-primary bg-primary/5"
            : "border-gray-200 hover:border-primary/50 hover:bg-gray-50"
        }
      `}
    >
      <div className="flex items-start gap-4">
        <div
          className={`
          p-3 rounded-lg transition-colors
          ${
            isSelected
              ? "bg-primary/10 text-primary"
              : "bg-gray-100 text-gray-600"
          }
        `}
        >
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-default mb-2">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        {isSelected && (
          <div className="absolute top-3 right-3">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default function SelectRole() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<"admin" | "staff" | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSelect = (role: "admin" | "staff") => {
    setSelectedRole(role);
    setIsLoading(true);

    // Redirect based on selected role after a short delay for better UX
    setTimeout(() => {
      if (role === "admin") {
        router.push("/login"); // Admin login route
      } else {
        router.push("/staff/login"); // Staff login route
      }
    }, 300);
  };

  return (
    <AuthLayout
      title="Select Your Role"
      subtitle="Choose your role to continue to the appropriate login page"
    >
      <div className="space-y-4">
        <RoleCard
          title="Administrator"
          description="Full system access with administrative privileges and management capabilities"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          }
          isSelected={selectedRole === "admin"}
          onClick={() => handleRoleSelect("admin")}
        />

        <RoleCard
          title="Staff"
          description="Limited access for daily operations and task management"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
          isSelected={selectedRole === "staff"}
          onClick={() => handleRoleSelect("staff")}
        />
      </div>

      {isLoading && (
        <div className="flex items-center justify-center mt-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-3 text-gray-600">Redirecting...</span>
        </div>
      )}

      <div className="pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Not sure which role to select? Contact your system administrator
        </p>
      </div>
    </AuthLayout>
  );
}
