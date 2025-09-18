import React, { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlStats from "../components/UrlStats";


function UrlShortener() {
  const [urls, setUrls] = useState([]);

  const handleShorten = (data) => {
    setUrls((prev) => [...prev, data]);
  };

  return (
    <div>
      <h2>URL Shortener</h2>
      <UrlForm onShorten={handleShorten} />
      <UrlStats urls={urls} />
    </div>
  );
}

export default UrlShortener;
