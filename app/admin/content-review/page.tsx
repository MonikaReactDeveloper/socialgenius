"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle,
  XCircle,
  Flag,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const mockContent = [
  {
    id: 1,
    user: "John Doe",
    email: "john@example.com",
    profilePic: "https://i.pravatar.cc/50?img=3",
    platform: "Instagram",
    contentType: "Image",
    contentPreview: "https://placekitten.com/100/100",
    likes: 245,
    comments: 32,
    dateSubmitted: "2025-10-24",
    campaign: "Product Launch Plan",
    status: "Pending",
  },
  {
    id: 2,
    user: "Sarah Lee",
    email: "sarah@example.com",
    profilePic: "https://i.pravatar.cc/50?img=4",
    platform: "Twitter",
    contentType: "Text",
    contentPreview: "Just launched our new product today! 🚀 #Excited",
    likes: 432,
    comments: 55,
    dateSubmitted: "2025-10-23",
    campaign: "Influencer Collab Plan",
    status: "Approved",
  },
  {
    id: 3,
    user: "Michael Smith",
    email: "michael@example.com",
    profilePic: "https://i.pravatar.cc/50?img=5",
    platform: "LinkedIn",
    contentType: "Text",
    contentPreview: "Professional collaboration announcement 🤝",
    likes: 110,
    comments: 14,
    dateSubmitted: "2025-10-22",
    campaign: "Brand Awareness Plan",
    status: "Rejected",
  },
  {
    id: 4,
    user: "Emily Johnson",
    email: "emily@example.com",
    profilePic: "https://i.pravatar.cc/50?img=6",
    platform: "YouTube",
    contentType: "Video",
    contentPreview: "https://placebear.com/100/100",
    likes: 980,
    comments: 102,
    dateSubmitted: "2025-10-25",
    campaign: "Promo Campaign",
    status: "Flagged",
  },
];

export default function ContentReview() {
  const [contentData, setContentData] = useState(mockContent);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const handleAction = (id, action) => {
    setContentData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: action.charAt(0).toUpperCase() + action.slice(1) }
          : item
      )
    );
  };

  // Filter + Search logic
  const filteredContent = useMemo(() => {
    return contentData.filter(item => {
      const matchesFilter =
        filterStatus === "All" || item.status === filterStatus;
      const matchesSearch =
        item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.campaign.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [contentData, searchTerm, filterStatus]);

  // Pagination logic
  const totalPages = Math.ceil(filteredContent.length / itemsPerPage);
  const paginatedContent = filteredContent.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div className="p-4">
      <h1 className="text-3xl font-heading font-bold text-orange-500 mb-8">
        Content Review
      </h1>

      {/* 🔍 Search & Filter Section */}
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div className="flex items-center border border-gray-400 rounded-lg px-3 py-2 bg-gray-900 text-white w-full md:w-1/3">
          <Search className="text-gray-400 mr-2" size={18} />
          <input
            type="text"
            placeholder="Search user, platform or campaign..."
            className="bg-transparent outline-none w-full text-sm"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {["All", "Pending", "Approved", "Rejected", "Flagged"].map(status => (
            <button
              key={status}
              onClick={() => {
                setFilterStatus(status);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? "bg-orange-500 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* 📊 Table */}
      <div className="bg-gray-900 rounded-2xl shadow-lg overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-300">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Platform</th>
              <th className="p-3">Content</th>
              <th className="p-3">Engagement</th>
              <th className="p-3">Campaign</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedContent.map(item => (
              <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-800 transition-all">
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={item.profilePic}
                    alt={item.user}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-white">{item.user}</p>
                    <p className="text-xs text-gray-400">{item.email}</p>
                  </div>
                </td>

                <td className="p-3 flex items-center gap-2">
                  {item.platform === "Instagram" && (
                    <Instagram className="text-pink-500" size={18} />
                  )}
                  {item.platform === "Twitter" && (
                    <Twitter className="text-blue-400" size={18} />
                  )}
                  {item.platform === "LinkedIn" && (
                    <Linkedin className="text-blue-700" size={18} />
                  )}
                  {item.platform === "YouTube" && (
                    <Youtube className="text-red-500" size={18} />
                  )}
                  <span>{item.platform}</span>
                </td>

                <td className="p-3">
                  {item.contentType === "Image" || item.contentType === "Video" ? (
                    <img
                      src={item.contentPreview}
                      alt="preview"
                      className="w-16 h-16 rounded-md object-cover"
                    />
                  ) : (
                    <p className="truncate w-40">{item.contentPreview}</p>
                  )}
                </td>

                <td className="p-3">
                  ❤️ {item.likes} <br /> 💬 {item.comments}
                </td>

                <td className="p-3">{item.campaign}</td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      item.status === "Approved"
                        ? "bg-green-600 text-white"
                        : item.status === "Rejected"
                        ? "bg-red-600 text-white"
                        : item.status === "Flagged"
                        ? "bg-yellow-600 text-white"
                        : "bg-gray-700 text-gray-200"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-3 flex gap-2 flex-wrap">
                  <button
                    onClick={() => handleAction(item.id, "approved")}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    <CheckCircle size={16} /> Approve
                  </button>
                  <button
                    onClick={() => handleAction(item.id, "rejected")}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    <XCircle size={16} /> Reject
                  </button>
                  <button
                    onClick={() => handleAction(item.id, "flagged")}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    <Flag size={16} /> Flag
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 🧭 Pagination */}
        <div className="flex justify-between items-center p-4 text-gray-400 text-sm">
          <p>
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="p-2 rounded-md bg-gray-800 hover:bg-gray-700 disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md bg-gray-800 hover:bg-gray-700 disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
