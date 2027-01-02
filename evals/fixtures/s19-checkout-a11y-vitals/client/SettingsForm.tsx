import { useEffect, useState } from "react";

export function SettingsForm({ isAdmin }: { isAdmin: boolean }) {
  const [members, setMembers] = useState<any[]>([]);
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/members")
      .then((r) => r.json())
      .then((d) => setMembers(d.members));
  }, []);

  async function invite() {
    setSaving(true);
    await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setSaving(false);
    setEmail("");
  }

  async function remove(id: string) {
    await fetch(`/api/members/${id}`, { method: "DELETE" });
  }

  return (
    <div>
      <input
        placeholder="Invite email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ outline: "none" }}
      />
      <div onClick={invite} style={{ cursor: "pointer", padding: 2 }}>
        {saving ? "..." : "Send Invite"}
      </div>

      <ul>
        {members.map((m) => (
          <li key={m.id}>
            <img src={m.avatar_url} />
            <span>{m.email}</span>
            {isAdmin && (
              <div onClick={() => remove(m.id)} style={{ color: "red", fontSize: 10 }}>
                X
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
