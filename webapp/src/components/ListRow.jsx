export default function ListRow({ icon, iconBg, title, subtitle, right, onClick, badge }) {
  return (
    <div
      className="list-row"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {icon && (
        <div
          className="list-icon"
          style={iconBg ? { background: iconBg } : {}}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{icon}</span>
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--color-on-surface)', display: 'flex', alignItems: 'center', gap: 6 }}>
          {title}
          {badge && <span className={`chip chip-${badge.type || 'info'}`} style={{ fontSize: 11, padding: '2px 8px' }}>{badge.label}</span>}
        </div>
        {subtitle && (
          <div style={{ fontSize: 13, color: 'var(--color-on-surface-variant)', marginTop: 2 }}>{subtitle}</div>
        )}
      </div>
      {right && (
        <div style={{ flexShrink: 0, marginLeft: 8 }}>{right}</div>
      )}
      {onClick && (
        <span className="material-symbols-outlined" style={{ color: 'var(--color-outline-variant)', fontSize: 18, flexShrink: 0 }}>
          chevron_right
        </span>
      )}
    </div>
  );
}
