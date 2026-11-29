
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllPackages,
  createPackage,
  updatePackage,
  togglePackageStatus,
} from "/src/services/packageService.js";
import "./Packages.css";

const emptyForm = {
  name: "",
  guestsNo: "",
  desc: "",
  includedHours: "",
  packagePrice: "",
  additionalHourPrice: "",
};

function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllPackages();
      setPackages(data.packages || data);
    } catch (err) {
      setError("Unable to load packages. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      const matchesSearch = pkg.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Active" && pkg.isActive) ||
        (filter === "Inactive" && !pkg.isActive);

      return matchesSearch && matchesFilter;
    });
  }, [packages, search, filter]);

  const openAddForm = () => {
    setEditingPackage(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (pkg) => {
    setEditingPackage(pkg);
    setFormData({
      name: pkg.name || "",
      guestsNo: pkg.guestsNo ?? "",
      desc: pkg.desc || "",
      includedHours: pkg.includedHours ?? "",
      packagePrice: pkg.packagePrice ?? "",
      additionalHourPrice: pkg.additionalHourPrice ?? "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPackage(null);
    setFormData(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const packageData = {
      name: formData.name.trim(),
      guestsNo: Number(formData.guestsNo),
      desc: formData.desc.trim(),
      includedHours: Number(formData.includedHours),
      packagePrice: Number(formData.packagePrice),
      additionalHourPrice: Number(formData.additionalHourPrice),
    };

    try {
      setSaving(true);

      if (editingPackage) {
        await updatePackage(editingPackage._id, packageData);
        toast.success("Package updated successfully!");
      } else {
        await createPackage(packageData);
        toast.success("Package created successfully!");
      }

      closeForm();
      await fetchPackages();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async () => {
  if (!confirmAction) return;

  const pkg = confirmAction;

  try {
    await togglePackageStatus(pkg._id);

    toast.success(
      pkg.isActive
        ? "Package deactivated successfully!"
        : "Package activated successfully!"
    );

    setConfirmAction(null);
    await fetchPackages();
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Unable to update package status."
    );
  }
};

  const activeCount = packages.filter((pkg) => pkg.isActive).length;
  const inactiveCount = packages.length - activeCount;

  return (
    <div className="packages-page">
      <div className="packages-header">
        <div>
          <span className="packages-eyebrow">MOMENT HAUS / MANAGEMENT</span>
          <h1>Packages</h1>
          <p>Manage your photography packages and pricing.</p>
        </div>

        <button className="package-add-btn" onClick={openAddForm}>
          <span>+</span> Add Package
        </button>
      </div>

      <div className="package-stats">
        <div className="package-stat-card">
          <span>Total Packages</span>
          <strong>{packages.length}</strong>
        </div>
        <div className="package-stat-card">
          <span>Active Packages</span>
          <strong>{activeCount}</strong>
        </div>
        <div className="package-stat-card">
          <span>Inactive Packages</span>
          <strong>{inactiveCount}</strong>
        </div>
      </div>

      <div className="packages-toolbar">
        <div className="package-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="package-filters">
          {["All", "Active", "Inactive"].map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="packages-message">Loading packages...</div>
      ) : error ? (
        <div className="packages-message error">{error}</div>
      ) : filteredPackages.length === 0 ? (
        <div className="packages-empty">
          <span>✧</span>
          <h3>No packages found</h3>
          <p>
            {search || filter !== "All"
              ? "Try changing your search or filter."
              : "Start by adding your first photography package."}
          </p>
          {!search && filter === "All" && (
            <button onClick={openAddForm}>Add your first package</button>
          )}
        </div>
      ) : (
        <div className="packages-grid">
          {filteredPackages.map((pkg, index) => (
            <article className="package-card" key={pkg._id}>
              {/* Decorative brand wave */}
              <svg
                className="package-card-wave"
                viewBox="0 0 600 120"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 25 C100 -5 160 30 250 75 C290 95 310 95 350 75 C440 30 500 -5 600 25 L600 120 L0 120 Z"
                  fill="#FFFFFF"
                />
              </svg>

              {/* White content panel */}
              <div className="package-card-inner">
                <div className="package-card-top">
                  <span className="package-number">
                    PACKAGE {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`package-status ${
                      pkg.isActive ? "active" : "inactive"
                    }`}
                  >
                    {pkg.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="package-card-heading">
                  <h2>{pkg.name}</h2>
                  <p>{pkg.desc || "\u00A0"}</p>
                </div>

                <div className="package-price">
                  <span>BHD</span>
                  <strong>{pkg.packagePrice}</strong>
                  <span>/ event day</span>
                </div>

                <div className="package-divider" />

                <div className="package-details">
                  <div>
                    <span>Guest capacity</span>
                    <strong>{pkg.guestsNo} guests</strong>
                  </div>

                  <div>
                    <span>Included photography</span>
                    <strong>{pkg.includedHours} hours / day</strong>
                  </div>

                  <div>
                    <span>Additional hour</span>
                    <strong>{pkg.additionalHourPrice} BHD / hour</strong>
                  </div>
                </div>

                <div className="package-card-actions">
                  <button
                    className="package-edit-btn"
                    onClick={() => openEditForm(pkg)}
                  >
                    Edit Package
                  </button>

                  <button
                    className={`package-toggle-btn ${
                      pkg.isActive ? "deactivate" : "activate"
                    }`}
                    onClick={() => setConfirmAction(pkg)}
                  >
                    {pkg.isActive ? "Deactivate" : "Activate"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <div className="package-modal-overlay" onClick={closeForm}>
          <div
            className="package-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="package-modal-header">
              <div>
                <span className="packages-eyebrow">MOMENT HAUS</span>
                <h2>{editingPackage ? "Edit Package" : "Create a Package"}</h2>
                <p>
                  {editingPackage
                    ? "Update the package information and pricing."
                    : "Add a new photography package to your collection."}
                </p>
              </div>
              <button
                type="button"
                className="package-modal-close"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="package-form-grid">
                <label className="package-form-full">
                  Package Name
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. The Signature"
                    required
                  />
                </label>

                <label>
                  Guest Capacity
                  <input
                    type="number"
                    name="guestsNo"
                    value={formData.guestsNo}
                    onChange={handleChange}
                    placeholder="e.g. 100"
                    min="1"
                    required
                  />
                </label>

                <label>
                  Included Hours / Day
                  <input
                    type="number"
                    name="includedHours"
                    value={formData.includedHours}
                    onChange={handleChange}
                    placeholder="e.g. 3"
                    min="0.5"
                    step="0.5"
                    required
                  />
                </label>

                <label>
                  Package Price (BHD / day)
                  <input
                    type="number"
                    name="packagePrice"
                    value={formData.packagePrice}
                    onChange={handleChange}
                    placeholder="e.g. 150"
                    min="0"
                    step="0.001"
                    required
                  />
                </label>

                <label>
                  Additional Hour (BHD)
                  <input
                    type="number"
                    name="additionalHourPrice"
                    value={formData.additionalHourPrice}
                    onChange={handleChange}
                    placeholder="e.g. 30"
                    min="0"
                    step="0.001"
                    required
                  />
                </label>

                <label className="package-form-full">
                  Package Description
                  <textarea
                    name="desc"
                    value={formData.desc}
                    onChange={handleChange}
                    placeholder="Describe what makes this package special..."
                    rows="3"
                    required
                  />
                </label>
              </div>

              <div className="package-form-note">
                ✧ Package price applies per event day. Additional hours are
                charged separately.
              </div>

              <div className="package-modal-actions">
                <button
                  type="button"
                  className="package-cancel-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="package-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingPackage
                      ? "Save Changes"
                      : "Create Package"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

{confirmAction && (
  <div
    className="package-confirm-overlay"
    onClick={() => setConfirmAction(null)}
  >
    <div
      className="package-confirm-modal"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="package-confirm-header">
        <span>✧ MOMENT HAUS ✧</span>
      </div>

      <div className="package-confirm-content">
        <span className="package-confirm-star">✧</span>

        <h3>
          {confirmAction.isActive
            ? "Deactivate Package?"
            : "Activate Package?"}
        </h3>

        <p>
          {confirmAction.isActive
            ? "This package will no longer be available for new bookings. Existing bookings will remain unchanged."
            : "This package will become available for new bookings again."}
        </p>

        <div className="package-confirm-actions">
          <button
            className="package-confirm-cancel"
            onClick={() => setConfirmAction(null)}
          >
            Keep Package
          </button>

          <button
            className="package-confirm-submit"
            onClick={handleToggleStatus}
          >
            {confirmAction.isActive
              ? "Yes, Deactivate"
              : "Yes, Activate"}
          </button>
        </div>

        <span className="package-confirm-footer">
          ✧ Made to remember ✧
        </span>
      </div>
    </div>
  </div>
)}

    </div>
  );
}

export default Packages;
