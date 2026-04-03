import React, { useEffect, useState } from "react";
import Loader from "./components/Header/Loader";
import Home3 from "./Home3";
import Newsletter_Popup from "./components/PopUp/NewsletterModal";

export default function Layout3() {
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const userData = localStorage.getItem("user");

  let user = null;

  if (userData && userData !== "undefined") {
    user = JSON.parse(userData);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const popupShown = sessionStorage.getItem("newsletterPopupShown");

      if (!popupShown) {
        const popupTimer = setTimeout(() => {
          setShowPopup(true);
          sessionStorage.setItem("newsletterPopupShown", "true");
        }, 500);

        return () => clearTimeout(popupTimer);
      }
    }
  }, [loading, user]);

  if (loading) return <Loader />;

  return (
    <>
      <Home3 />

      <Newsletter_Popup show={showPopup} onClose={() => setShowPopup(false)} />
    </>
  );
}
