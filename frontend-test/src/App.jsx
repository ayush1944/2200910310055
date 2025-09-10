import React, { useEffect, useState } from "react";
import ShortenForm from './components/ShortenFrom'
import UrlList from './components/UrlList'



const App = () => {
  const [urls, setUrls] = useState([]);


  const fetchUrls = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/url/my-urls");
      const data = await res.json();
      setUrls(data);
    } catch (err) {
      console.error("Error fetching URLs", err);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Url Shortner </h1>
      <ShortenForm refreshUrls={fetchUrls} />
      <UrlList urls={urls} />
    </div>
  );
};

export default App;
