export const PasswordToggle = ({ visible, onToggle }) => (
  <button
    type="button"
    className="auth-toggle"
    onClick={onToggle}
    aria-pressed={visible}
    aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
  >
    {visible ? 'Ocultar' : 'Mostrar'}
  </button>
)