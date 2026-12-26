export function AdminPanel({ user, targetUserId }) {
  async function handleDelete() {
    await fetch(`/api/users/${targetUserId}`, {
      method: "DELETE",
      headers: { "x-admin-key": import.meta.env.VITE_ADMIN_API_KEY }
    });
  }
  if (user.role !== "admin") return null;
  return <button onClick={handleDelete}>Delete Account</button>;
}
