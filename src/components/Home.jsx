import React from "react";
import { FaFileWord } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
function Home({ darkMode }) {
  const [select, setSelect] = useState(null);
  const [downloadError,setDownloadError] = useState("")


  const handleFileChange = (e) => {
    // console.log(e.target.files[0]);
    setSelect(e.target.files[0]);
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  if (!select) {
    alert("Please select a file");
    return;
  }

  const formData = new FormData();
  formData.append("file", select);

  try {
    const response = await axios.post(
      "http://localhost:3000/file",
      formData,
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");

    link.href = url;
    link.download = select.name.replace(/\.[^/.]+$/, "") + ".pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);

    setSelect(null);
    setDownloadError("");
    alert("File converted successfully");
  } catch (error) {
    console.error("Download error:", error);
  }
};


  return (
    <div className="flex flex-col items-center justify-center p-10 space-y-4">
      <div
        className={`border-2 border-dashed px-6 py-3 border-indigo-300 flex flex-col items-center space-y-4 ${
          darkMode ? "bg-gray-700 text-white" : "bg-white text-gray-700"
        }`}
      >
        <h1 className="text-2xl font-bold">Convert Word to PDF Online</h1>

        <img
          className="h-28 w-48 object-contain"
          src="https://miro.medium.com/v2/resize:fit:1400/1*j3Jh-sJD9Dgq8mISOkVyEA.png"
          alt="Word to PDF"
        />

        <p>Convert your Word files to PDF for free</p>

        <div className="flex flex-col items-center space-y-3">
          <input
            className="hidden"
            type="file"
            onChange={handleFileChange}
            accept=".doc,.docx"
            id="FileInput"
          />
          <label
            htmlFor="FileInput"
            className={`w-full flex items-center justify-center px-4 py-6 rounded-lg shadow-lg cursor-pointer border border-blue-300 space-x-2 ${
              darkMode
                ? "bg-gray-600 text-white hover:bg-blue-700"
                : "bg-gray-100 text-gray-700 hover:bg-blue-700 hover:text-white"
            }`}
          >
            <FaFileWord className="text-2xl" />
            <span className="text-lg font-medium">
              {select ? select.name : "Choose File"}
            </span>
          </label>
          {/* today learn these new disabled features */}
          <button
            onClick={handleSubmit}
            disabled={!select}
            className="px-6 py-2 bg-blue-600 disabled:bg-gray-400 disabled:pointer-events-none text-white rounded-lg hover:bg-blue-700 duration-300"
          >
            Convert PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
