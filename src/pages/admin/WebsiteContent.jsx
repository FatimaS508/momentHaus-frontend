
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getWebsiteContent,
  updateWebsiteContent,
} from "../../services/websiteContentService";
import api from "../../services/api";
import "./WebsiteContent.css";

const initialContent = {
  logo: { imageUrl: "", publicId: "" },
  hero: {
    heading: "",
    subtitle: "",
    description: "",
    imageUrl: "",
    publicId: "",
    buttonText: "",
    buttonLink: "",
  },
  contact: {
    email: "",
    phone: "",
    whatsapp: "",
    instagram: "",
    tiktok: "",
  },
  footer: {
    description: "",
    copyrightText: "",
  },
};

function WebsiteContent() {
  const [content, setContent] = useState(initialContent);
  const [loading, setLoading] = useState(true);
  const [openSection, setOpenSection] = useState("logo");
  const [savingSection, setSavingSection] = useState("");
  const [selectedFiles, setSelectedFiles] = useState({
    logo: null,
    hero: null,
  });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await getWebsiteContent();

        if (data.content) {
          setContent({
            logo: { ...initialContent.logo, ...data.content.logo },
            hero: { ...initialContent.hero, ...data.content.hero },
            contact: { ...initialContent.contact, ...data.content.contact },
            footer: { ...initialContent.footer, ...data.content.footer },
          });
        }
      } catch (err) {
        toast.error("Unable to load website content.");
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const handleChange = (section, field, value) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleFileChange = (section, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5 MB.");
      return;
    }

    setSelectedFiles((prev) => ({
      ...prev,
      [section]: file,
    }));
  };

  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await api.post("/upload", formData);
    return response.data;
  };

  const handleSave = async (section) => {
    try {
      setSavingSection(section);

      let sectionData = { ...content[section] };
      const selectedFile = selectedFiles[section];

      if (selectedFile) {
        const uploaded = await uploadImage(selectedFile);

        sectionData = {
          ...sectionData,
          imageUrl: uploaded.imageUrl,
          publicId: uploaded.publicId,
        };
      }

      await updateWebsiteContent({
        [section]: sectionData,
      });

      setContent((prev) => ({
        ...prev,
        [section]: sectionData,
      }));

      setSelectedFiles((prev) => ({
        ...prev,
        [section]: null,
      }));

      toast.success("Website content saved successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to save changes."
      );
    } finally {
      setSavingSection("");
    }
  };

  const toggleSection = (section) => {
    setOpenSection((prev) => (prev === section ? "" : section));
  };

  const renderImageUpload = (section, label) => {
    const currentImage = content[section].imageUrl;
    const selectedFile = selectedFiles[section];
    const preview = selectedFile
      ? URL.createObjectURL(selectedFile)
      : currentImage;

    return (
      <div className="website-image-field">
        <label>{label}</label>

        {preview ? (
          <div className="website-image-preview">
            <img src={preview} alt={`${label} preview`} />
          </div>
        ) : (
          <div className="website-image-placeholder">
            <span>✧</span>
            <p>No image uploaded yet</p>
          </div>
        )}

        <label className="website-upload-btn">
          <span>↑</span> {selectedFile ? "Choose Another Image" : "Upload Image"}
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleFileChange(section, e.target.files[0])
            }
            hidden
          />
        </label>

        <small>JPG, PNG or WEBP · Maximum 5 MB</small>
      </div>
    );
  };

  const renderInput = (section, field, label, placeholder, type = "text") => (
    <label className="website-form-field">
      {label}
      <input
        type={type}
        value={content[section][field] || ""}
        placeholder={placeholder}
        onChange={(e) =>
          handleChange(section, field, e.target.value)
        }
      />
    </label>
  );

  const renderTextarea = (section, field, label, placeholder) => (
    <label className="website-form-field website-full-field">
      {label}
      <textarea
        rows="4"
        value={content[section][field] || ""}
        placeholder={placeholder}
        onChange={(e) =>
          handleChange(section, field, e.target.value)
        }
      />
    </label>
  );

  const sections = [
    { id: "logo", number: "01", title: "Brand Logo", description: "Manage your website identity." },
    { id: "hero", number: "02", title: "Homepage Hero", description: "Edit the main homepage introduction." },
    { id: "contact", number: "03", title: "Contact Information", description: "Manage your contact details and social links." },
    { id: "footer", number: "04", title: "Footer", description: "Edit the information displayed at the bottom of your website." },
  ];

  if (loading) {
    return <div className="website-content-loading">Loading website content...</div>;
  }

  return (
    <div className="website-content-page">
      <div className="website-content-header">
        <div>
          <span className="website-content-eyebrow">
            MOMENT HAUS / WEBSITE MANAGEMENT
          </span>
          <h1>Website Content</h1>
          <p>Manage the content visitors see on your website.</p>
        </div>
      </div>

      <div className="website-content-intro">
        <span>✧</span>
        <div>
          <strong>Your website, your story.</strong>
          <p>Changes are saved to your website content database.</p>
        </div>
      </div>

      <div className="website-content-sections">
        {sections.map((section) => (
          <div className="website-content-section" key={section.id}>
            <button
              className={`website-section-heading ${
                openSection === section.id ? "expanded" : ""
              }`}
              onClick={() => toggleSection(section.id)}
            >
              <span className="website-section-number">{section.number}</span>

              <span className="website-section-title">
                <strong>{section.title}</strong>
                <small>{section.description}</small>
              </span>

              <span className="website-section-chevron">
                {openSection === section.id ? "−" : "+"}
              </span>
            </button>

            {openSection === section.id && (
              <div className="website-section-body">
                {section.id === "logo" && (
                  <>
                    {renderImageUpload("logo", "Website Logo")}
                    <p className="website-field-note">
                      This logo is intended for your website header and brand identity.
                    </p>
                  </>
                )}

                {section.id === "hero" && (
                  <div className="website-form-grid">
                    {renderInput("hero", "heading", "Main Heading", "e.g. Moments Worth Keeping")}
                    {renderInput("hero", "subtitle", "Subtitle", "Your memories, instantly printed.")}

                    {renderTextarea(
                      "hero",
                      "description",
                      "Description",
                      "Write a short introduction to Moment Haus..."
                    )}

                    {renderImageUpload("hero", "Hero Image")}

                    {renderInput("hero", "buttonText", "Button Text", "e.g. Explore Our Packages")}
                    {renderInput("hero", "buttonLink", "Button Link", "e.g. /packages")}
                  </div>
                )}

                {section.id === "contact" && (
                  <div className="website-form-grid">
                    {renderInput("contact", "email", "Email Address", "hello@example.com", "email")}
                    {renderInput("contact", "phone", "Phone Number", "+973 XXXXXXXX", "tel")}
                    {renderInput("contact", "whatsapp", "WhatsApp Number", "+973 XXXXXXXX", "tel")}
                    {renderInput("contact", "instagram", "Instagram URL", "https://instagram.com/...")}
                    {renderInput("contact", "tiktok", "TikTok URL", "https://tiktok.com/@...")}
                  </div>
                )}

                {section.id === "footer" && (
                  <div className="website-form-grid">
                    {renderTextarea(
                      "footer",
                      "description",
                      "Footer Description",
                      "A short description about Moment Haus..."
                    )}

                    {renderInput(
                      "footer",
                      "copyrightText",
                      "Copyright Text",
                      "© 2026 Moment Haus. All rights reserved."
                    )}
                  </div>
                )}

                <div className="website-section-save">
                  <button
                    onClick={() => handleSave(section.id)}
                    disabled={savingSection === section.id}
                  >
                    {savingSection === section.id
                      ? "Saving..."
                      : "Save Changes"}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default WebsiteContent;
