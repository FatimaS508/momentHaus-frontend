
import toast from "react-hot-toast";
import "./BrandToast.css";

export function showSuccessToast(message) {
  toast.custom(
    (t) => (
      <div
        className={`brand-toast ${t.visible ? "show" : "hide"}`}
        role="status"
      >
        {/* Decorative sprinkles */}
        <div className="toast-sprinkles" aria-hidden="true">
          <span className="sprinkle s1">✦</span>
          <span className="sprinkle s2">✿</span>
          <span className="sprinkle s3">✧</span>
          <span className="sprinkle s4">♥</span>
          <span className="sprinkle s5">✦</span>
          <span className="sprinkle s6">·</span>
          <span className="sprinkle s7">✧</span>
          <span className="sprinkle s8">✿</span>
          <span className="sprinkle s9">·</span>
          <span className="sprinkle s10">✦</span>
        </div>

        {/* Brand heading */}
        <div className="brand-toast-top">
          <span className="brand-toast-star">✦</span>
          <span className="brand-toast-name">MOMENT HAUS</span>
          <span className="brand-toast-star">✦</span>
        </div>

        {/* Main message */}
        <div className="brand-toast-main">
          <div className="brand-toast-icon">
            <span>✓</span>
          </div>

          <div className="brand-toast-text">
            <h3>{message}</h3>
          </div>
        </div>

        {/* Bottom message */}
        <div className="brand-toast-bottom">
          <span>✧ Made to remember ✧</span>
        </div>
      </div>
    ),
    {
      duration: 4000,
      position: "top-right",
    }
  );
}

