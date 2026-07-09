import error from "./../src/assets/icon-error.svg";
import retry from "./../src/assets/icon-retry.svg";

const ErrorState = ({ message, onRetry, city }) => {
  return (
    <div className="error-state">
      <div className="error-state-card">
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={error}
            alt="Error"
            style={{ width: "2rem", height: "2rem", marginBottom: "1rem" }}
          />
        </div>
        <h2 className="error-state-title">Something went wrong</h2>
        <p className="error-state-message">
          {message ||
            `We couldn't fetch weather details for ${city || "this place"}.`}
        </p>
        <button type="button" onClick={onRetry} className="error-state-button">
          <div style={{ display: "flex" }}>
            <img
              src={retry}
              alt=""
              style={{ display: "inline-block", marginRight: "0.5rem" }}
            />
            <p>Retry</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ErrorState;
