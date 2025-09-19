import "bootstrap/dist/css/bootstrap.min.css";

function SearchBar(props) {
  const { searchTerm, setSearchTerm } = props;
  return (
    <div className="mb-4">
      <input
        type="search"
        className="form-control"
        placeholder="Search by name or username..."
        style={{
          width: "300px",
          maxWidth: "100%",
        }}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
