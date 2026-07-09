import "../styles/loading.css";

const LoadingScreen = ({ message = "Bringing weather to you..." }) => {
  return (
    <div className="loading-screen">
      <div className="loading-spinner" aria-hidden="true" />
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingScreen;
