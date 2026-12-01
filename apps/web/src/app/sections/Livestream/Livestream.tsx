"use client";
import React, { useEffect, useState } from 'react';
import "./Livestream.css";

function TransparentBelt({ src, className }: { src: string; className?: string }) {
  const [cleanSrc, setCleanSrc] = useState<string>(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        // Strip pure/near-white background pixels while keeping the blue/pink belt intact
        if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) {
          data[i + 3] = 0;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setCleanSrc(canvas.toDataURL("image/png"));
    };
  }, [src]);

  return <img src={cleanSrc} alt="" className={className} draggable={false} />;
}

function LiveStream() {
  return (
    <div className='livestream-container' id="LiveStream">
      <div className="title-container">
        <div className="header-container">
          <div className="header-img-wrap">
            <h2 className="aisle-heading">Aisle 3 · Live Stream</h2>
          </div>
        </div>
      </div>

      <div className="livestream-content">
        <p className="about-text livestream-text">
          Watch the event unfold in real time — tune in to WEHack 2027
        </p>

        <h3 className="checkout-title">Ring it up</h3>

        <div className="checkout">
          <div className="checkout-tv">
            <span className="recap-sign"><span className="jp-text">お会計</span> · Recap</span>
            {/* iframe is positioned over the screen area of the TV png (1216x1181) */}
            <img src="/img/static/images/wemart-tv.png" alt="" className="w-full h-auto block" />
            <iframe
              className="absolute bg-black"
              style={{ left: '5.6%', top: '20.4%', width: '82.5%', height: '42.6%' }}
              src="https://www.youtube.com/embed/HMght4Po7KM"
              title="WEHack live stream"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* conveyor: items slide right to left toward the register under the TV */}
          <div className="belt" aria-hidden="true">
            <TransparentBelt src="/img/static/images/conveyor/belt.png" className="belt-img" />
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <img
                key={n}
                src={`/img/static/images/conveyor/item-${n}.png`}
                alt=""
                className="belt-item"
                style={{ animationDelay: `${-(n - 1) * 2.5}s` }}
              />
            ))}
          </div>
        </div>

        <a
          href="https://www.youtube.com/@wehackutd7730/streams"
          target="_blank"
          rel="noopener noreferrer"
          className="watch-btn"
        >
          <span className="watch-btn-inner">
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Watch Live on YouTube
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}

export default LiveStream;