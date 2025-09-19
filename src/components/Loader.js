import { Helix } from "ldrs/react";
import "ldrs/react/Helix.css";
import "./Loader.css";
function Loader() {
  return (
    <div className="loader-container">
      <Helix size="45" speed="2.5" color="black" />
    </div>
  );
}

export default Loader;
