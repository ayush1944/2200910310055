import React, { useState } from "react";

const ShortenForm = ({ refreshUrls }) => {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/url/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl: longUrl }),
      });
      const data = await res.json();
      setShortUrl(data.shortUrl);
      refreshUrls();
    } catch (err) {
      console.error("Error shortening URL", err);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-md w-full max-w-md mb-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="url"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          required
          className="p-2 border rounded w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Shorten
        </button>
      </form>
      {shortUrl && (
        <p className="mt-4 text-green-600">
          Short URL:{" "}
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            {shortUrl}
          </a>
        </p>
      )}
    </div>
  );
};

export default ShortenForm;
