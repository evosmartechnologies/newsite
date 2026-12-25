const message = encodeURIComponent("Hi Evo Smart Technologies! I have a question about your services.");

export default function WhatsAppWidget() {
  return (
    <a
      className="evo-chat-widget"
      href={`https://wa.me/971525623436?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Evo Smart Technologies on WhatsApp"
    >
      <span className="evo-chat-widget__avatar" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="presentation">
          <path d="M32 12V7" stroke="#c9f66f" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="6" r="3" fill="#c9f66f" />
          <path d="M8 34H5m54 0h-3" stroke="#c9f66f" strokeWidth="4" strokeLinecap="round" />
          <rect x="9" y="15" width="46" height="42" rx="16" fill="#f5f4ef" />
          <rect x="14" y="21" width="36" height="29" rx="11" fill="#111216" />
          <ellipse className="evo-chat-widget__eye" cx="24" cy="33" rx="2.7" ry="4" fill="#c9f66f" />
          <ellipse className="evo-chat-widget__eye" cx="40" cy="33" rx="2.7" ry="4" fill="#c9f66f" />
          <path d="M26 42q6 5 12 0" fill="none" stroke="#a9caff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 56h20" stroke="#7655f6" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="evo-chat-widget__status" />
      </span>
      <span className="evo-chat-widget__copy">
        <span>Need a hand?</span>
        <strong>Chat with Evo</strong>
      </span>
      <span className="evo-chat-widget__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
