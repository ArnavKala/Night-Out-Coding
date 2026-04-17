export default function Header({
  title,
  subtitle,
  onNewChat,
  onClearChat,
  onMenuToggle,
}) {
  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuToggle}>
          ☰
        </button>
        <div className="header__info">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>
      <div className="header__actions">
        <button
          className="header__action-btn"
          title="New Chat"
          onClick={onNewChat}
        >
          ✨
        </button>
        <button
          className="header__action-btn"
          title="Clear Chat"
          onClick={onClearChat}
        >
          🗑️
        </button>
      </div>
    </header>
  );
}
