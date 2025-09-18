import React from "react";

function UrlStats({ urls }) {
  return (
    <div>
      <h3>Shortened URLs</h3>
      <ul>
        {urls.map((u, idx) => (
          <li key={idx}>
            {u.originalUrl} ➡ <a href={u.shortUrl}>{u.shortUrl}</a> (expires in {u.expiryMinutes} min)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UrlStats;
