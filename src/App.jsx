import { useState } from "react";
import Landing from "./LandingPage";
import LoginDetails from "./LoginDetails";

function App() {
  const [page, setPage] = useState("signin");

  return (
    <div className="wrapper">
      {page === "landing" ? (
        <Landing />
      ) : (
        <LoginDetails page={page} setPage={setPage} />
      )}
    </div>
  );
}

export default App;