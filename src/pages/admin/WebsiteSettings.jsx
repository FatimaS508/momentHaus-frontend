
import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import "./WebsiteSettings.css";

function WebsiteSettings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const formatDate = (date) => {
    if (!date) return "";
    const value = new Date(date);
    const offset = value.getTimezoneOffset();
    return new Date(value.getTime() - offset * 60000)
      .toISOString()
      .slice(0, 16);
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await api.get("/website-settings");
        const data = response.data.settings;

        setSettings({
          ...data,
          schedule: {
            ...data.schedule,
            startAt: formatDate(data.schedule?.startAt),
            endAt: formatDate(data.schedule?.endAt),
          },
        });
      } catch (error) {
        toast.error("Failed to load website settings.");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleModeChange = (value) => {
    setSettings((prev) => ({ ...prev, mode: value }));
  };

  const handlePageChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      temporaryPage: {
        ...prev.temporaryPage,
        [field]: value,
      },
    }));
  };

  const handleScheduleChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [field]: value,
      },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await api.put("/website-settings", settings);

      toast.success("Website settings saved successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading website settings...</p>;
  if (!settings) return <p>Unable to load website settings.</p>;

  return (
    <div className="website-settings-page">
      <div className="page-header">
        <h1>Website Settings</h1>
        <p>Manage your public website visibility and temporary page.</p>
      </div>

      <form onSubmit={handleSave}>
        <section className="settings-section">
          <h2>Website Mode</h2>

          <label>
            Select website mode
            <select
              value={settings.mode}
              onChange={(e) => handleModeChange(e.target.value)}
            >
              <option value="normal">Normal Website</option>
              <option value="temporary">Temporary Page</option>
              <option value="maintenance">Maintenance Mode</option>
            </select>
          </label>
        </section>

        <section className="settings-section">
          <h2>Temporary Page Content</h2>

          <label>
            Heading
            <input
              type="text"
              value={settings.temporaryPage.title}
              onChange={(e) => handlePageChange("title", e.target.value)}
            />
          </label>

          <label>
            Description
            <textarea
              value={settings.temporaryPage.description}
              onChange={(e) => handlePageChange("description", e.target.value)}
            />
          </label>

          <label>
            Image URL
            <input
              type="text"
              value={settings.temporaryPage.image}
              onChange={(e) => handlePageChange("image", e.target.value)}
              placeholder="Paste image URL"
            />
          </label>

          <label>
            Button Text
            <input
              type="text"
              value={settings.temporaryPage.buttonText}
              onChange={(e) => handlePageChange("buttonText", e.target.value)}
            />
          </label>

          <label>
            Button Link
            <input
              type="text"
              value={settings.temporaryPage.buttonLink}
              onChange={(e) => handlePageChange("buttonLink", e.target.value)}
            />
          </label>

          <label>
            Page Theme
            <select
              value={settings.temporaryPage.theme}
              onChange={(e) => handlePageChange("theme", e.target.value)}
            >
              <option value="burgundy">Burgundy</option>
              <option value="blue">Blue</option>
              <option value="ivory">Ivory</option>
            </select>
          </label>

          <label>
            <input
              type="checkbox"
              checked={settings.temporaryPage.showLogo}
              onChange={(e) => handlePageChange("showLogo", e.target.checked)}
            />
            Show Moment Haus logo
          </label>

          <label>
            <input
              type="checkbox"
              checked={settings.temporaryPage.showCountdown}
              onChange={(e) => handlePageChange("showCountdown", e.target.checked)}
            />
            Show countdown
          </label>
        </section>

        <section className="settings-section">
          <h2>Schedule</h2>

          <label>
            <input
              type="checkbox"
              checked={settings.schedule.enabled}
              onChange={(e) => handleScheduleChange("enabled", e.target.checked)}
            />
            Enable scheduled temporary mode
          </label>

          <label>
            Start Date & Time
            <input
              type="datetime-local"
              value={settings.schedule.startAt || ""}
              onChange={(e) => handleScheduleChange("startAt", e.target.value)}
              disabled={!settings.schedule.enabled}
            />
          </label>

          <label>
            End Date & Time
            <input
              type="datetime-local"
              value={settings.schedule.endAt || ""}
              onChange={(e) => handleScheduleChange("endAt", e.target.value)}
              disabled={!settings.schedule.enabled}
            />
          </label>
        </section>

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}

export default WebsiteSettings;
