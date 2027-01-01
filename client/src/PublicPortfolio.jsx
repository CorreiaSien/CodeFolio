
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Minimalist from "./templates/Minimalist";
import Cyberpunk from "./templates/Cyberpunk";
import { Helmet } from "react-helmet-async";
function PublicPortfolio() {
  const { username } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://codefolio-backend-28ey.onrender.com/api/portfolio/${username}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Portfolio not found");
        }
        return response.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [username]);

  if (loading) return <p>Loading portfolio...</p>;
  if (error) return <p>{error}</p>;

 return (
  <>
    <Helmet>
      <title>{user.name} | CodeFolio</title>
      <meta
        name="description"
        content={user.bio || "Developer portfolio created with CodeFolio"}
      />
    </Helmet>

    {user.templateId === "cyberpunk" ? (
      <Cyberpunk user={user} />
    ) : (
      <Minimalist user={user} />
    )}
  </>
);
}

export default PublicPortfolio;
