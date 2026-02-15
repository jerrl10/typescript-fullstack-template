import "./Error.css";

export const Error = ({ status = 404 }) => {
  const message = {
    401: "You do not have access to this page.",
    404: "An error seems to have occurred."
  }[status];
  return (
    <div id="error">
      <p>{message}</p>
      <a href="/">Back to start</a>
    </div>
  );
}
