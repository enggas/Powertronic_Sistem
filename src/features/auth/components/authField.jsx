export const AuthField = ({
  id,
  label,
  error,
  accion,
  type = 'text',
  ...resto
}) => {
  const idError = `${id}-error`

  return (
    <div className="auth-field">
      <label className="auth-field__label" htmlFor={id}>
        {label}
      </label>

      <div className="auth-field__control">
        <input
          id={id}
          name={id}
          type={type}
          className={`auth-field__input ${accion ? 'auth-field__input--con-accion' : ''}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? idError : undefined}
          {...resto}
        />
        {accion && <div className="auth-field__accion">{accion}</div>}
      </div>

      {error && (
        <p id={idError} className="auth-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}