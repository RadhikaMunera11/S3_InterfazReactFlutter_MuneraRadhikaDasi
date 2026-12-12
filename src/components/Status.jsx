export default function Status({ title, message, error = false, action, actionText }) {
  return (
    <div className="status" role={error ? 'alert' : 'status'}>
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {action && <button className="primary-button" type="button" onClick={action}>{actionText}</button>}
    </div>
  );
}
