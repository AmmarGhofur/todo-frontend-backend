const ErrorMessage = ({ message, onRetry }) => {
  if (!message) return null;

  return (
    <div className="error-message">
      <span>{message}</span>
      {onRetry && <button className="retry-btn" onClick={onRetry}>Retry</button>}
    </div>
  );
};

export default ErrorMessage;
