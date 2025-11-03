// export default function CalendarPage() {
//   return (
//     <div>
//       <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Content Calendar</h1>
//       <div className="bg-background rounded-2xl shadow-sm p-12 text-center">
//         <p className="text-foreground-muted">Calendar view coming soon...</p>
//       </div>
//     </div>
//   )
// }
"use client"
import { useState } from "react";
import { FaInstagram, FaFacebook, FaLinkedin, FaTwitter, FaPinterest, FaYoutube } from "react-icons/fa";
import image from '../../../components/assets/socialmedia.png'
const mockPosts = [
  {
    id: 1,
    date: "2025-02-22",
    time: "2:30 PM",
    platform: "Instagram",
    image: "/path-to-image1.jpg",
    caption: "Our mobile app is now live!",
  },
  {
    id: 2,
    date: "2025-02-22",
    time: "3:00 PM",
    platform: "Facebook",
    image: "/path-to-image2.jpg",
    caption: "You can apply now to our program",
  },
  {
    id: 3,
    date: "2025-02-22",
    time: "2:30 PM",
    platform: "LinkedIn",
    image: "/path-to-image3.jpg",
    caption: "New chequeing account update",
  },
];

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState("2025-02-22");

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return <FaInstagram className="w-4 h-4 text-pink-500" />;
      case "Facebook":
        return <FaFacebook className="w-4 h-4 text-blue-600" />;
      case "LinkedIn":
        return <FaLinkedin className="w-4 h-4 text-blue-700" />;
      case "Twitter":
        return <FaTwitter className="w-4 h-4 text-sky-400" />;
      case "Pinterest":
        return <FaPinterest className="w-4 h-4 text-red-500" />;
      case "YouTube":
        return <FaYoutube className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const postsByDate = mockPosts.filter((post) => post.date === selectedDate);

  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      <h1 className="text-3xl font-heading font-bold text-foreground mb-8">Content Calendar</h1>

      {/* Calendar Header */}
      <div className="grid grid-cols-7 gap-4 text-center mb-6">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="font-semibold">{day}</div>
        ))}
      </div>

      {/* Calendar Posts */}
      <div className="grid grid-cols-7 gap-4 mb-12">
        {["2025-02-21", "2025-02-22", "2025-02-23", "2025-02-24", "2025-02-25", "2025-02-26", "2025-02-27"].map((date) => (
          <div
            key={date}
            className={`border rounded-lg p-2 h-40 flex flex-col gap-1 cursor-pointer ${
              selectedDate === date ? "border-blue-500 bg-blue-50" : "border-gray-200"
            }`}
            onClick={() => setSelectedDate(date)}
          >
            <span className="font-semibold">{new Date(date).getDate()}</span>
            {mockPosts
              .filter((post) => post.date === date)
              .map((post) => (
                <div key={post.id} className="flex items-center gap-1 bg-white p-1 rounded shadow-sm">
                  {getPlatformIcon(post.platform)}
                  <span className="text-xs truncate">{post.caption}</span>
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* Selected Date Details */}
      <div className="bg-background rounded-2xl shadow-md p-6">
        <h2 className="font-bold mb-4">Posts for {selectedDate}</h2>
        {postsByDate.length === 0 ? (
          <p className="text-foreground-muted">No posts scheduled for this date.</p>
        ) : (
          postsByDate.map((post) => (
            <div key={post.id} className="flex items-center gap-4 mb-4">
              <img src={post.image} alt="post" className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{post.platform}</p>
                <p className="text-sm text-foreground-muted">{post.caption}</p>
                <p className="text-xs text-foreground-muted">{post.time}</p>
              </div>
              <button className="px-4 py-2 bg-[#FFA500] text-white rounded-lg text-sm">
                Post now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
