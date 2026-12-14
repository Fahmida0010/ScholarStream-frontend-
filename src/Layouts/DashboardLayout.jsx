import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { FaCog, FaArrowLeft, FaBars, FaTimes } from "react-icons/fa";
import {
  FaUser,
  FaPlus,
  FaUsers,
  FaChartPie,
  FaSchool,
  FaUserGraduate,
} from "react-icons/fa";
import useRole from "../hooks/useRole";
import useAuth from "../hooks/useAuth";
import { VscFeedback } from "react-icons/vsc";

const DashboardLayout = () => {
  const { user } = useAuth();
  const { role, isRoleLoading } = useRole();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    /* bg-gray-100 এর জায়গায় bg-base-200 এবং টেক্সট কালার ফিক্স করা হয়েছে */
    <div className="flex flex-col lg:flex-row bg-base-200 min-h-screen text-base-content transition-colors duration-300">
      {/* MOBILE TOP BAR */}
      <div className="flex items-center justify-between bg-base-300 px-4 py-3 shadow-md lg:hidden sticky top-0 z-30">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <button
          type="button"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          aria-label="Toggle Sidebar"
          className="p-2 rounded-lg hover:bg-base-100 transition-colors"
        >
          {isSidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* MOBILE BACKDROP */}
      {isSidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* Sidebar - bg-gray-300 এর জায়গায় bg-base-300 করা হয়েছে */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-base-300 shadow-xl p-7 transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 lg:shrink-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6 lg:block">
          <h1 className="text-2xl font-bold text-left">Dashboard</h1>
          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close Sidebar"
            className="p-2 rounded-lg hover:bg-base-100 transition-colors lg:hidden"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* COMMON LINKS */}
        <ul className="space-y-3">
          <li>
            <NavLink
              to="/dashboard"
              onClick={closeSidebar}
              /* hover:bg-gray-200 এর জায়গায় hover:bg-base-100 */
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100 transition-colors"
            >
              <FaUser /> My Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/settings"
              onClick={closeSidebar}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100 transition-colors"
            >
              <FaCog /> Settings
            </NavLink>
          </li>
          <li>
            <Link
              to="/"
              onClick={closeSidebar}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100 transition-colors"
            >
              <FaArrowLeft /> Back to Home
            </Link>
          </li>
        </ul>

        {/* ROLE LOADING SKELETON */}
        {isRoleLoading ? (
          <div className="mt-6 space-y-3 animate-pulse">
            <div className="h-3 w-28 bg-base-100/70 rounded mb-3"></div>
            <div className="h-9 w-full bg-base-100/70 rounded-lg"></div>
            <div className="h-9 w-full bg-base-100/70 rounded-lg"></div>
            <div className="h-9 w-full bg-base-100/70 rounded-lg"></div>
          </div>
        ) : (
          <>
            {/* ADMIN ONLY */}
            {role === "admin" && (
              <>
                {/* text-gray-500 এর জায়গায় text-base-content/50 (opacity) ব্যবহার করা হয়েছে */}
                <h2 className="mt-6 mb-2 text-base-content/50 text-sm">
                  ADMIN PANEL
                </h2>
                <ul className="space-y-3">
                  <li>
                    <NavLink
                      to="/dashboard/add-scholarship"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaPlus /> Add Scholarship
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/manage-scholarships"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaSchool /> Manage Scholarships
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/manage-users"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaUsers /> Manage Users
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/analytics"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaChartPie /> Analytics
                    </NavLink>
                  </li>
                </ul>
              </>
            )}

            {/* MODERATOR ONLY */}
            {role === "moderator" && (
              <>
                <h2 className="mt-6 mb-2 text-base-content/50 text-sm">
                  MODERATOR PANEL
                </h2>
                <ul className="space-y-3">
                  <li>
                    <NavLink
                      to="/dashboard/manage-applications"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaSchool /> Manage Applications
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/all-reviews"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaUsers /> All Reviews
                    </NavLink>
                  </li>
                </ul>
              </>
            )}

            {/* STUDENT ONLY */}
            {role === "student" && (
              <>
                <h2 className="mt-6 mb-2 text-base-content/50 text-sm">
                  STUDENT PANEL
                </h2>
                <ul className="space-y-3">
                  <li>
                    <NavLink
                      to="/dashboard/my-applications"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <FaUserGraduate /> My Application
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      to="/dashboard/my-reviews"
                      onClick={closeSidebar}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-100"
                    >
                      <VscFeedback /> My Reviews
                    </NavLink>
                  </li>
                </ul>
              </>
            )}
          </>
        )}
      </aside>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6 lg:p-10 bg-base-100 transition-colors duration-300">
        {isRoleLoading ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-8 w-56 bg-base-200 rounded-lg"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-28 bg-base-200 rounded-xl"></div>
              <div className="h-28 bg-base-200 rounded-xl"></div>
              <div className="h-28 bg-base-200 rounded-xl"></div>
            </div>
            <div className="h-64 w-full bg-base-200 rounded-xl"></div>
          </div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
};

export default DashboardLayout;