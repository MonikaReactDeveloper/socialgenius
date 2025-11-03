"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function CaptionGenerator() {
  const [network, setNetwork] = useState("");
  const [style, setStyle] = useState("");
  const [language, setLanguage] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!network || !style || !language || !description) {
      alert("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setCaption("");

    // Simulate AI response
    setTimeout(() => {
      setCaption(
        `✨ Here's your ${style} caption for ${network} in ${language}:\n\n"${description} — ${keywords}"\n\n#GeneratedBySocialGenius`
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold text-orange-500 text-center mb-8">
          AI Caption Generator
        </h1>

        <div className="space-y-5">
          {/* Network */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Network
            </label>
            <select
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none"
              value={network}
              onChange={(e) => setNetwork(e.target.value)}
            >
              <option value="">Select Network</option>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>LinkedIn</option>
              <option>Twitter</option>
              <option>YouTube</option>
            </select>
          </div>

          {/* Style */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Style
            </label>
            <select
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
            >
              <option value="">Select Style</option>
              <option>Professional</option>
              <option>Casual</option>
              <option>Humorous</option>
              <option>Inspirational</option>
              <option>Trendy</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Language
            </label>
            <select
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="">Select Language</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Description
            </label>
            <textarea
              maxLength={200}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Type your description..."
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none resize-none"
            ></textarea>
            <div className="text-right text-xs text-gray-400">
              {description.length}/200
            </div>
          </div>

          {/* Keywords */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Keywords
            </label>
            <textarea
              maxLength={200}
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Type your keywords..."
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 focus:border-orange-500 focus:outline-none resize-none"
            ></textarea>
            <div className="text-right text-xs text-gray-400">
              {keywords.length}/200
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex justify-center items-center gap-2 bg-orange-500 hover:bg-orange-300 text-white font-semibold py-3 rounded-lg transition-all duration-300 disabled:opacity-60"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Generate Caption"}
          </button>

          {/* Output */}
          {caption && (
            <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h2 className="text-orange-400 font-semibold mb-2">
                Generated Caption:
              </h2>
              <p className="text-gray-100 whitespace-pre-wrap">{caption}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
