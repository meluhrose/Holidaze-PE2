import { useEffect } from "react";
import { fetchVenues } from "./api/venues";

function App() {
  useEffect(() => {
    fetchVenues()
      .then((result) => {
        console.log(result.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  // return <h1>Holidaze</h1>;
  return (
    <div>
      <h1>Holidaze</h1>
    </div>
  );
}

export default App;