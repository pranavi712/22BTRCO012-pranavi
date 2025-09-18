import React, { useState } from "react";
import { shortenUrl } from "../api/url";

function UrlForm({ onShorten }) {
  const [url, setUrl] = useState("");
  const [expiry, setExpiry] = useState(10);

  const handleSubmit = async () => {
    const result = await shortenUrl(url, expiry);
    onShorten(result);
  };

  return (
    <div>
      <input placeholder="Enter URL" onChange={(e) => setUrl(e.target.value)} />
      <input
        type="number"
        placeholder="Expiry (minutes)"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />
      <button onClick={handleSubmit}>Shorten</button>
    </div>
  );
}

export default UrlForm;
