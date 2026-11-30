"use client";
import { useState } from "react";

// Put your photo at /public/avatar.jpg. Until then a monogram is shown.
export default function Avatar({ initials }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      {failed ? (
        <span className="avatar-mono" aria-hidden="true">{initials}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/avatar.jpg" alt="Portrait of Andrie Yael Dizon" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
