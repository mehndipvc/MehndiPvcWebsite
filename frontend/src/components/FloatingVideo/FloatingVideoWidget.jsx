import { useState, useRef, useEffect } from "react";

function FloatingVideoWidget() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  const videoRef = useRef(null);
  const popupVideoRef = useRef(null);

  useEffect(() => {
    const handleFirstClick = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        setIsMuted(false);
      }
    };

    document.addEventListener("click", handleFirstClick, {
      once: true,
    });

    return () => {
      document.removeEventListener("click", handleFirstClick);
    };
  }, []);

  const closeWidget = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }

    setIsVisible(false);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuteState = !isMuted;

      videoRef.current.muted = newMuteState;
      setIsMuted(newMuteState);
    }
  };

  const openPopup = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }

    setShowPopup(true);
  };

  const closePopup = () => {
    if (popupVideoRef.current) {
      popupVideoRef.current.pause();
      popupVideoRef.current.currentTime = 0;
    }

    setShowPopup(false);

    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  if (!isVisible) return null;

  return (
    <>
      <div className="floating-video-widget" id="videoWidget">
        <button className="close-widget" onClick={closeWidget}>
          <i className="fa-solid fa-xmark"></i>
        </button>

        <button className="mute-btn" onClick={toggleMute}>
          <i
            className={`fa-solid ${
              isMuted ? "fa-volume-xmark" : "fa-volume-high"
            }`}
          ></i>
        </button>

        <div className="video-trigger" onClick={openPopup}>
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            id="floatingVideo"
          >
            <source src="/assets/videos/promo.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {showPopup && (
        <div className="video-modal-overlay" onClick={closePopup}>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={closePopup}>
              <i className="fa-solid fa-xmark"></i>
            </button>

            <video
              ref={popupVideoRef}
              controls
              autoPlay
              playsInline
              className="popup-video"
            >
              <source src="/assets/videos/promo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </>
  );
}

export default FloatingVideoWidget;
