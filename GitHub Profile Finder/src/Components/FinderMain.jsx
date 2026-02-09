import "../App.css";
import { useState, useEffect } from "react";
import Card from "./Card";

const FinderMain = () => {
  const [userName, setUsername] = useState("aryansinha1818");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    fetchGithubUserData;
  }

  async function fetchGithubUserData() {
    setLoading(true);
    const res = await fetch(`https://api.github.com/users/${userName}`);

    const data = await res.json();

    if (data) {
      setUserData(data);
      setLoading(false);
      setUsername("");
    }
    console.log(data);
  }

  useEffect(() => {
    fetchGithubUserData();
  }, []);

  if (loading) {
    return <h1> Loading Data ! Please wait</h1>;
  }

  return (
    <div className="github-profile-container">
      <div className="input-wrapper">
        <input
          type="text"
          name="search-by-username"
          placeholder="Search GitHub Username...."
        />
        <button onClick={handleSubmit}>Search</button>
      </div>
      {userData !== null ? <Card user={userData} /> : null}
    </div>
  );
};

export default FinderMain;
