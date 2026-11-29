
import { useEffect } from "react";
import "./SplashScreen.css";
import WhatsAppButton from "../../components/public/WhatsAppButton";

function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-screen">
      <div className="splash-logo">
        <img src="/images/MH_logo.png" alt="Moment Haus" />
      </div>

      <div className="splash-loader">
        <span></span>
      </div>
      <WhatsAppButton />
    </div>
  );
}

export default SplashScreen;
