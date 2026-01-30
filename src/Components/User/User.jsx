import { useParams } from "react-router-dom";

export default function User() {
  const { userId } = useParams();

  return (
    <div style={{ padding: "24px" }}>
      <h1>User Profile</h1>

      <p>
        Viewing profile for user ID:
        <strong> {userId}</strong>
      </p>

      <p>
        This ID comes directly from the URL.
      </p>
    </div>
  );
}
