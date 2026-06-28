export default function Button({
  children,
  variant = 'primary',
  full = false,
  large = false,
  disabled = false,
  loading = false,
  onClick,
  style = {},
  type = 'button',
}) {
  const classes = [
    'btn',
    variant === 'primary'   ? 'btn-primary' : '',
    variant === 'container' ? 'btn-primary-container' : '',
    variant === 'secondary' ? 'btn-secondary' : '',
    full  ? 'btn-full' : '',
    large ? 'btn-lg'   : '',
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      style={style}
    >
      {loading ? (
        <>
          <span
            style={{
              display: 'inline-block',
              width: 16,
              height: 16,
              border: '2px solid rgba(255,255,255,0.4)',
              borderTopColor: 'white',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
            }}
          />
          Yuklanmoqda...
        </>
      ) : children}
    </button>
  );
}
