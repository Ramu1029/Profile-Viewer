import "bootstrap/dist/css/bootstrap.min.css";

const NotFound = () => (
  <div className="text-center my-5">
    <img
      src="/NoResultImage.png"
      alt="No Result"
      className="img-fluid mb-4"
      style={{ maxWidth: "400px" }}
    />
    <h1 className="h3 fw-bold mb-3">Oops! Nothing here</h1>
    <p className="text-muted fs-5">
      No profiles match your search. You can go back and try again.
    </p>
  </div>
);

export default NotFound;
