import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Button from "../../../components/Shared/Button/Button";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageScholarships = () => {
  const axiosSecure = useAxiosSecure();
  const [scholarships, setScholarships] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const { loading } = useAuth();

  const fetchData = async () => {
    setIsFetching(true);
    try {
      const res = await axiosSecure(`${import.meta.env.VITE_API_URL}/manage-scholarships`);
      if (Array.isArray(res.data)) {
        setScholarships(res.data);
      } else {
        setScholarships([]);
      }
    } catch (error) {
      console.log("API Error:", error);
      setScholarships([]);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete?",
      text: "Are you sure you want to delete this scholarship?",
      icon: "warning",
      showCancelButton: true,
    });

    if (confirm.isConfirmed) {
      await axios.delete(`${import.meta.env.VITE_API_URL}/manage-scholarship/${id}`);
      Swal.fire("Deleted!", "Scholarship removed!", "success");
      fetchData();
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-base-content">
      <h1 className="text-2xl font-bold mb-5 text-left">Manage Scholarships</h1>

      {/* Desktop Table - bg-purple-300 বদলে bg-base-100 করা হয়েছে */}
      <div className="hidden lg:block overflow-x-auto rounded-xl shadow-lg border border-base-300">
        <table className="w-full bg-base-100">
          <thead>
            <tr className="bg-purple-600 text-white">
              <th className="p-3">Image</th>
              <th className="p-3">Scholarship</th>
              <th className="p-3">University</th>
              <th className="p-3">Deadline</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isFetching ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-b border-base-300 animate-pulse">
                  <td className="p-3">
                    <div className="w-16 h-12 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-44 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-36 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-24 rounded bg-base-300"></div>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              scholarships.map((scholar) => (
                /* hover:bg-base-200 ডার্ক মোডে সুন্দর দেখায় */
                <tr key={scholar._id} className="border-b border-base-300 hover:bg-base-200 transition-colors">
                  <td className="p-3">
                    <img src={scholar.image} alt="" className="w-16 rounded border border-base-300" />
                  </td>
                  <td className="p-3 font-medium">{scholar.scholarshipName}</td>
                  <td className="p-3">{scholar.universityName}</td>
                  <td className="p-3">{scholar.deadline}</td>
                  <td className="p-3 flex gap-2 flex-wrap">
                    <Button
                      onClick={() => (window.location.href = `/dashboard/update-scholarship/${scholar._id}`)}
                      className="bg-sky-500 text-white border-none"
                    >
                      Update
                    </Button>
                    <Button onClick={() => handleDelete(scholar._id)} className="bg-red-500 text-white border-none">
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Tablet Table */}
      <div className="hidden md:block lg:hidden overflow-x-auto rounded-xl shadow-lg border border-base-300">
        <table className="w-full bg-base-100">
          <thead>
            <tr className="bg-purple-600 text-white">
              <th className="p-2">Scholarship</th>
              <th className="p-2">University</th>
              <th className="p-2">Deadline</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-300">
            {isFetching ? (
              Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="animate-pulse">
                  <td className="p-2 flex items-center gap-2">
                    <div className="w-12 h-10 rounded bg-base-300 shrink-0"></div>
                    <div className="h-4 w-32 rounded bg-base-300"></div>
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-28 rounded bg-base-300"></div>
                  </td>
                  <td className="p-2">
                    <div className="h-4 w-20 rounded bg-base-300"></div>
                  </td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                      <div className="h-8 w-16 rounded bg-base-300"></div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              scholarships.map((scholar) => (
                <tr key={scholar._id} className="hover:bg-base-200 transition-colors">
                  <td className="p-2 flex items-center gap-2">
                    <img src={scholar.image} alt="" className="w-12 rounded border border-base-300" />
                    <span className="font-medium">{scholar.scholarshipName}</span>
                  </td>
                  <td className="p-2">{scholar.universityName}</td>
                  <td className="p-2">{scholar.deadline}</td>
                  <td className="p-2 flex flex-wrap gap-2">
                    <Button
                      onClick={() => (window.location.href = `/dashboard/update-scholarship/${scholar._id}`)}
                      className="bg-sky-500 text-white border-none"
                    >
                      Update
                    </Button>
                    <Button onClick={() => handleDelete(scholar._id)} className="bg-red-500 text-white border-none">
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards - bg-purple-300 বদলে bg-base-100 */}
      <div className="md:hidden space-y-4">
        {isFetching ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-base-100 border border-base-300 rounded-xl shadow p-4 space-y-3 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded bg-base-300 shrink-0"></div>
                <div className="h-5 w-40 rounded bg-base-300"></div>
              </div>
              <div className="h-4 w-3/4 rounded bg-base-300"></div>
              <div className="h-4 w-1/2 rounded bg-base-300"></div>
              <div className="space-y-2 pt-2">
                <div className="h-9 w-full rounded bg-base-300"></div>
                <div className="h-9 w-full rounded bg-base-300"></div>
              </div>
            </div>
          ))
        ) : (
          scholarships.map((scholar) => (
            <div key={scholar._id} className="bg-base-100 border border-base-300 rounded-xl shadow p-4 space-y-2">
              <div className="flex items-center gap-3">
                <img src={scholar.image} alt="" className="w-16 h-16 rounded border border-base-300" />
                <h2 className="font-bold text-lg">{scholar.scholarshipName}</h2>
              </div>
              <p className="text-sm opacity-80 font-medium"><b>University:</b> {scholar.universityName}</p>
              <p className="text-sm opacity-80 font-medium"><b>Deadline:</b> {scholar.deadline}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button
                  onClick={() => (window.location.href = `/dashboard/update-scholarship/${scholar._id}`)}
                  className="bg-sky-500 text-white w-full border-none"
                >
                  Update
                </Button>
                <Button onClick={() => handleDelete(scholar._id)} className="bg-red-500 text-white w-full border-none">
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageScholarships;