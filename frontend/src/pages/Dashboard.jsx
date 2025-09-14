



import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div style={{ padding: "1rem" }}>
      <h1>Welcome to your Dashboard</h1>
      <p>Hello, {user?.name}!</p>
    </div>
  );
}
