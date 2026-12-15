import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const inputClass = "mt-1 block w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-forest/20 text-sm";

export default function ProfileForm({ onSave }: { onSave?: () => void }) {
  const { savedProfile, register } = useAuth();
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="space-y-4 text-sm text-forest"
      onChange={() => setSaved(false)}
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        register({
          name: String(fields.get("name")).trim(),
          username: String(fields.get("username")),
          travelStyle: String(fields.get("travelStyle")),
        });
        setSaved(true);
        onSave?.();
      }}
    >
      <label className="block">Display name
        <input className={inputClass} name="name" defaultValue={savedProfile?.name} required maxLength={60} pattern=".*\S.*" />
      </label>
      <label className="block">Username
        <input className={inputClass} name="username" defaultValue={savedProfile?.username} required maxLength={30} pattern="[a-zA-Z0-9_]+" title="Use letters, numbers and underscores" />
      </label>
      <label className="block">Travel style
        <select className={inputClass} name="travelStyle" defaultValue={savedProfile?.travelStyle}>
          {["Adventure", "Cultural", "Backpacker", "Luxury"].map(style => <option key={style}>{style}</option>)}
        </select>
      </label>
      <button type="submit" className="w-full py-3 bg-forest text-sand rounded-xl font-semibold hover:bg-forest-light transition-colors">
        {savedProfile ? "Save profile" : "Create profile"}
      </button>
      {saved && !onSave && <p role="status">Profile updated.</p>}
    </form>
  );
}
