
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllMessages,
  getMessageById,
  updateMessageStatus,
  deleteMessage,
} from "../../services/messageService";
import "./Messages.css";

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [updating, setUpdating] = useState(false);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllMessages();
      setMessages(data.messages || []);
    } catch (err) {
      setError("Unable to load messages. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        item.name,
        item.email,
        item.subject,
      ].some((value) => value?.toLowerCase().includes(searchText));

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [messages, search, filter]);

  const newCount = messages.filter((item) => item.status === "New").length;
  const readCount = messages.filter((item) => item.status === "Read").length;
  const repliedCount = messages.filter(
    (item) => item.status === "Replied"
  ).length;

  const openMessage = async (id) => {
    try {
      setDetailLoading(true);
      setSelectedMessage(null);

      const data = await getMessageById(id);
      setSelectedMessage(data.contactMessage);
    } catch (err) {
      toast.error("Unable to open this message.");
    } finally {
      setDetailLoading(false);
    }
  };

  const handleStatusChange = async (status) => {
    if (!selectedMessage || updating) return;

    try {
      setUpdating(true);

      const data = await updateMessageStatus(selectedMessage._id, status);
      const updatedMessage = data.contactMessage;

      setSelectedMessage(updatedMessage);
      setMessages((prev) =>
        prev.map((item) =>
          item._id === updatedMessage._id ? updatedMessage : item
        )
      );

      toast.success(`Message marked as ${status.toLowerCase()}.`);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to update message status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedMessage) return;

    try {
      await deleteMessage(selectedMessage._id);

      setMessages((prev) =>
        prev.filter((item) => item._id !== selectedMessage._id)
      );

      setSelectedMessage(null);
      setConfirmDelete(false);
      toast.success("Message deleted successfully.");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to delete message."
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="messages-page">
      <div className="messages-header">
        <div>
          <span className="messages-eyebrow">
            MOMENT HAUS / COMMUNICATION
          </span>
          <h1>Messages</h1>
          <p>Every message is a chance to create a memorable experience.</p>
        </div>
      </div>

      <div className="messages-stats">
        <div className="message-stat-card">
          <span>Total Messages</span>
          <strong>{messages.length}</strong>
        </div>

        <div className="message-stat-card">
          <span>New Messages</span>
          <strong>{newCount}</strong>
        </div>

        <div className="message-stat-card">
          <span>Read</span>
          <strong>{readCount}</strong>
        </div>

        <div className="message-stat-card">
          <span>Replied</span>
          <strong>{repliedCount}</strong>
        </div>
      </div>

      <div className="messages-toolbar">
        <div className="message-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by name, email or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="message-filters">
          {["All", "New", "Read", "Replied"].map((item) => (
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
        <div className="messages-state">Loading messages...</div>
      ) : error ? (
        <div className="messages-state error">{error}</div>
      ) : filteredMessages.length === 0 ? (
        <div className="messages-empty">
          <span>✧</span>
          <h3>No messages found</h3>
          <p>
            {search || filter !== "All"
              ? "Try changing your search or filter."
              : "When someone contacts Moment Haus, their message will appear here."}
          </p>
        </div>
      ) : (
        <div className="messages-list">
          <div className="messages-list-heading">
            <span>INBOX</span>
            <span>{filteredMessages.length} MESSAGES</span>
          </div>

          {filteredMessages.map((item) => (
            <button
              className="message-row"
              key={item._id}
              onClick={() => openMessage(item._id)}
            >
              <div className="message-avatar">
                {item.name?.charAt(0)?.toUpperCase() || "M"}
              </div>

              <div className="message-main">
                <div className="message-sender-line">
                  <strong>{item.name}</strong>
                  <span
                    className={`message-status ${item.status?.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>

                <span className="message-subject">{item.subject}</span>
                <span className="message-preview">{item.message}</span>
              </div>

              <div className="message-date">
                <span>{formatDate(item.createdAt)}</span>
                <small>{formatTime(item.createdAt)}</small>
              </div>

              <span className="message-arrow">›</span>
            </button>
          ))}
        </div>
      )}

      {(detailLoading || selectedMessage) && (
        <div
          className="message-modal-overlay"
          onClick={() => {
            if (!detailLoading) setSelectedMessage(null);
          }}
        >
          <div
            className="message-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {detailLoading ? (
              <div className="messages-state">Opening message...</div>
            ) : (
              <>
                <div className="message-modal-header">
                  <div>
                    <span className="messages-eyebrow">
                      MOMENT HAUS / INBOX
                    </span>
                    <h2>Message Details</h2>
                  </div>

                  <button
                    className="message-modal-close"
                    onClick={() => setSelectedMessage(null)}
                  >
                    ×
                  </button>
                </div>

                <div className="message-detail-status">
                  <span
                    className={`message-status ${selectedMessage.status.toLowerCase()}`}
                  >
                    {selectedMessage.status}
                  </span>
                  <span>
                    {formatDate(selectedMessage.createdAt)} ·{" "}
                    {formatTime(selectedMessage.createdAt)}
                  </span>
                </div>

                <div className="message-detail-person">
                  <div className="message-avatar large">
                    {selectedMessage.name?.charAt(0)?.toUpperCase() || "M"}
                  </div>

                  <div>
                    <h3>{selectedMessage.name}</h3>
                    <p>{selectedMessage.email}</p>
                    {selectedMessage.phoneNumber && (
                      <p>{selectedMessage.phoneNumber}</p>
                    )}
                  </div>
                </div>

                <div className="message-detail-content">
                  <span>SUBJECT</span>
                  <h3>{selectedMessage.subject}</h3>

                  <span>MESSAGE</span>
                  <p>{selectedMessage.message}</p>
                </div>

                <div className="message-modal-actions">
                  {selectedMessage.status !== "Read" && (
                    <button
                      className="message-action secondary"
                      disabled={updating}
                      onClick={() => handleStatusChange("Read")}
                    >
                      Mark as Read
                    </button>
                  )}

                  {selectedMessage.status !== "Replied" && (
                    <button
                      className="message-action primary"
                      disabled={updating}
                      onClick={() => handleStatusChange("Replied")}
                    >
                      Mark as Replied
                    </button>
                  )}

                  <button
                    className="message-action delete"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete
                  </button>
                </div>

                <div className="message-modal-footer">
                  ✧ Made to remember ✧
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {confirmDelete && (
        <div
          className="message-confirm-overlay"
          onClick={() => setConfirmDelete(false)}
        >
          <div
            className="message-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="message-confirm-header">
              <span>✧ MOMENT HAUS ✧</span>
              <h2>A Little Goodbye</h2>
              <p>MESSAGE MANAGEMENT</p>
            </div>

            <div className="message-confirm-content">
              <h3>Delete This Message?</h3>
              <p>
                This message will be permanently deleted. This action cannot
                be undone.
              </p>

              <div className="message-confirm-actions">
                <button
                  className="message-confirm-cancel"
                  onClick={() => setConfirmDelete(false)}
                >
                  Keep Message
                </button>

                <button
                  className="message-confirm-delete"
                  onClick={handleDelete}
                >
                  Yes, Delete
                </button>
              </div>

              <span>✧ Made to remember ✧</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;
