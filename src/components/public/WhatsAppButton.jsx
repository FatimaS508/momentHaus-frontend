
import { MessageCircle } from "lucide-react";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "97300000000"; // Replace with your business number

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${phoneNumber}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      className="whatsapp-floating-btn"
      onClick={handleWhatsApp}
      aria-label="Contact us on WhatsApp"
      title="Chat with us"
    >
      <MessageCircle size={25} />
    </button>
  );
};

export default WhatsAppButton;
