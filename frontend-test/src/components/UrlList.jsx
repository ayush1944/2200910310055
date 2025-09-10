import React from "react";

const UrlList = ({ urls }) => {
  if (!urls || urls.length === 0) {
    return <p className="text-gray-600">No URLs shortened yet.</p>;
  }

  return (
    <div className="w-full max-w-md">
      <h2 className="text-xl font-semibold mb-2">Your URLs</h2>
      <ul className="space-y-2">
        {urls.map((url) => (
          <li
            key={url._id}
            className="bg-white p-3 rounded shadow flex flex-col sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm text-gray-700 truncate w-60">
                {url.originalUrl}
              </p>
              <a
                href={`http://localhost:5000/${url.shortId}`}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                {`http://localhost:5000/${url.shortId}`}
              </a>
            </div>
            <p className="text-sm text-gray-500">Clicks: {url.clicks}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UrlList;
