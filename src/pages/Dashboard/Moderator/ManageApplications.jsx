import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Button from "../../../components/Shared/Button/Button";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const API = import.meta.env.VITE_API_URL;

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  // Fetch applications
  useEffect(() => {
    axiosSecure(`${API}/applications`)
      .then((res) => {
        setApplications(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Update application status
  const updateStatus = async (id, newStatus) => {
    try {
      const res = await axiosSecure.patch(
        `${API}/manage-application/${id}`,
        { status: newStatus }
      );

      if (res.data.modifiedCount > 0) {
        setApplications((prev) =>
          prev.map((app) =>
            app._id === id ? { ...app, status: newStatus } : app
          )
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-3 sm:p-6 md:p-8 lg:p-10 w-full max-w-full mx-auto text-base-content">
      <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-center lg:text-left">
        Manage Applications
      </h2>

      {/* DESKTOP TABLE */}
      <div className="hidden lg:block overflow-x-auto rounded-xl shadow-lg border border-base-300 bg-base-100">
        <table className="min-w-full text-sm xl:text-base">
          <thead className="bg-blue-500 text-white">
            <tr className="text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">University</th>
              <th className="p-3">Status</th>
              <th className="p-3">Payment</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-t border-base-300 animate-pulse">
                  <td className="p-3">
                    <div className="h-4 w-28 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-44 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-36 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-6 w-20 rounded-full bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-14 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-2">
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                      <div className="h-8 w-20 rounded bg-base-300"></div>
                      <div className="h-8 w-28 rounded bg-base-300"></div>
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              applications.map((app) => (
                <tr key={app._id} className="border-t border-base-300 hover:bg-base-200 transition-colors">
                  <td className="p-3">{app.userName}</td>
                  <td className="p-3 break-all">{app.userEmail}</td>
                  <td className="p-3">{app.universityName}</td>
                  <td className="p-3 capitalize">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      app.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {app.paymentStatus === "paid" ? (
                      <span className="text-green-500 font-semibold">Paid</span>
                    ) : (
                      <span className="text-red-500 font-semibold">Unpaid</span>
                    )}
                  </td>
                  <td className="p-3 flex items-center justify-center gap-2 flex-wrap">
                    <Button
                      onClick={() =>
                        navigate(`/dashboard/manage-details/${app._id}`)
                      }
                      className="btn-sm"
                    >
                      Details
                    </Button>
                    <Button
                      onClick={() =>
                        navigate(`/dashboard/feedback/${app._id}`)
                      }
                      className="bg-green-600 btn-sm text-white border-none"
                    >
                      Feedback
                    </Button>
                    <select
                      className="border border-base-300 bg-base-100 p-1 rounded w-28 capitalize text-sm outline-none"
                      value={app.status}
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                    >
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                    </select>
                    <Button
                      onClick={() => updateStatus(app._id, "rejected")}
                      className="bg-red-600 text-white btn-sm border-none"
                    >
                      Cancel
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE & TABLET CARDS */}
      <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="border border-base-300 p-4 rounded-xl shadow-sm bg-base-100 space-y-3 animate-pulse"
            >
              <div className="h-4 w-40 rounded bg-base-300"></div>
              <div className="h-4 w-52 rounded bg-base-300"></div>
              <div className="h-4 w-44 rounded bg-base-300"></div>
              <div className="h-4 w-28 rounded bg-base-300"></div>
              <div className="h-4 w-24 rounded bg-base-300"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                <div className="h-9 w-full rounded bg-base-300"></div>
                <div className="h-9 w-full rounded bg-base-300"></div>
                <div className="h-9 w-full rounded bg-base-300"></div>
                <div className="h-9 w-full rounded bg-base-300"></div>
              </div>
            </div>
          ))
        ) : (
          applications.map((app) => (
            <div
              key={app._id}
              className="border border-base-300 p-4 rounded-xl shadow-sm bg-base-100 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5 text-sm sm:text-base">
                <p>
                  <strong>Name:</strong> {app.userName}
                </p>
                <p className="break-all">
                  <strong>Email:</strong> {app.userEmail}
                </p>
                <p>
                  <strong>University:</strong> {app.universityName}
                </p>
                <p className="flex items-center gap-2">
                  <strong>Status:</strong>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                      app.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {app.status}
                  </span>
                </p>
                <p>
                  <strong>Payment:</strong>{" "}
                  {app.paymentStatus === "paid" ? (
                    <span className="text-green-500 font-semibold">Paid</span>
                  ) : (
                    <span className="text-red-500 font-semibold">Unpaid</span>
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                <Button
                  onClick={() =>
                    navigate(`/dashboard/manage-details/${app._id}`)
                  }
                  className="w-full"
                >
                  Details
                </Button>
                <Button
                  onClick={() => navigate(`/dashboard/feedback/${app._id}`)}
                  className="bg-green-600 w-full text-white border-none"
                >
                  Feedback
                </Button>
                <select
                  className="border border-base-300 bg-base-100 p-2 rounded w-full capitalize text-sm outline-none"
                  value={app.status}
                  onChange={(e) => updateStatus(app._id, e.target.value)}
                >
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                </select>
                <Button
                  onClick={() => updateStatus(app._id, "rejected")}
                  className="bg-red-600 text-white w-full border-none"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageApplications;