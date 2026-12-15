import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Save, Globe, Image, Link2, FileText } from "lucide-react";

const tabs = ["General", "Featured", "Social Media", "Legal"];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState("General");
  const [saved, setSaved] = useState(false);

  const [general, setGeneral] = useState({
    platformName: "Wanderlogue",
    tagline: "Document Your Journey. Inspire the World.",
    logo: "",
    supportEmail: "support@wanderlogue.com",
    maxUploadSize: "10",
    allowRegistrations: true,
    requireEmailVerification: false,
  });

  const [social, setSocial] = useState({
    twitter: "https://twitter.com/wanderlogue",
    instagram: "https://instagram.com/wanderlogue",
    facebook: "https://facebook.com/wanderlogue",
    youtube: "",
    tiktok: "",
  });

  const [tos, setTos] = useState(`Terms of Service

Last updated: January 1, 2024

Welcome to Wanderlogue. By using our platform, you agree to these terms.

1. User Content
You retain ownership of content you post. By posting, you grant Wanderlogue a license to display and distribute your content.

2. Prohibited Content
You may not post content that is illegal, harmful, or violates others' rights.

3. Privacy
Your use of Wanderlogue is subject to our Privacy Policy.`);

  const [privacy, setPrivacy] = useState(`Privacy Policy

Last updated: January 1, 2024

Wanderlogue respects your privacy. This policy explains how we collect and use your data.

1. Data We Collect
We collect information you provide directly, such as name, email, and travel content.

2. How We Use Your Data
We use your data to provide and improve our services.

3. Data Sharing
We do not sell your personal data to third parties.`);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AdminLayout>
      <div className="space-y-5">
        {/* Tabs */}
        <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1 w-fit">
          {tabs.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === t ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}>{t}</button>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 max-w-2xl">
          {activeTab === "General" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-blue-400" />
                <h3 className="text-white font-semibold">Platform Settings</h3>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Platform Name</label>
                <input value={general.platformName} onChange={(e) => setGeneral({ ...general, platformName: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Tagline</label>
                <input value={general.tagline} onChange={(e) => setGeneral({ ...general, tagline: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Support Email</label>
                <input value={general.supportEmail} onChange={(e) => setGeneral({ ...general, supportEmail: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Max Upload Size (MB)</label>
                <input type="number" value={general.maxUploadSize} onChange={(e) => setGeneral({ ...general, maxUploadSize: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-white text-sm font-medium">Allow New Registrations</p>
                  <p className="text-gray-500 text-xs">Let new users create accounts</p>
                </div>
                <button onClick={() => setGeneral({ ...general, allowRegistrations: !general.allowRegistrations })} className={`relative w-11 h-6 rounded-full transition-colors ${general.allowRegistrations ? "bg-blue-600" : "bg-gray-700"}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${general.allowRegistrations ? "left-6" : "left-1"}`} />
                </button>
              </div>
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-white text-sm font-medium">Require Email Verification</p>
                  <p className="text-gray-500 text-xs">Users must verify email before posting</p>
                </div>
                <button onClick={() => setGeneral({ ...general, requireEmailVerification: !general.requireEmailVerification })} className={`relative w-11 h-6 rounded-full transition-colors ${general.requireEmailVerification ? "bg-blue-600" : "bg-gray-700"}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${general.requireEmailVerification ? "left-6" : "left-1"}`} />
                </button>
              </div>
            </div>
          )}

          {activeTab === "Featured" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Image className="w-4 h-4 text-blue-400" />
                <h3 className="text-white font-semibold">Featured Content</h3>
              </div>
              <p className="text-gray-500 text-sm">Select which destinations and journals appear on the homepage. Use the star icon in Destinations and Journals tables to feature content.</p>
              <div className="bg-gray-800/50 rounded-xl p-4 space-y-3">
                <p className="text-gray-400 text-sm font-medium">Currently Featured Destinations</p>
                {["Kyoto, Japan", "Santorini, Greece", "Bali, Indonesia"].map((d) => (
                  <div key={d} className="flex items-center justify-between bg-gray-800 rounded-lg px-3 py-2">
                    <span className="text-white text-sm">{d}</span>
                    <span className="text-amber-400 text-xs">⭐ Featured</span>
                  </div>
                ))}
              </div>
              <div className="bg-gray-800/50 rounded-xl p-4">
                <p className="text-gray-400 text-sm font-medium mb-3">Hero Banner Image URL</p>
                <input placeholder="https://..." className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
            </div>
          )}

          {activeTab === "Social Media" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Link2 className="w-4 h-4 text-blue-400" />
                <h3 className="text-white font-semibold">Social Media Links</h3>
              </div>
              {Object.entries(social).map(([key, val]) => (
                <div key={key}>
                  <label className="block text-gray-400 text-sm mb-1.5 capitalize">{key}</label>
                  <input value={val} onChange={(e) => setSocial({ ...social, [key]: e.target.value })} placeholder={`https://${key}.com/wanderlogue`} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              ))}
            </div>
          )}

          {activeTab === "Legal" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-blue-400" />
                <h3 className="text-white font-semibold">Legal Documents</h3>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Terms of Service</label>
                <textarea value={tos} onChange={(e) => setTos(e.target.value)} rows={8} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none font-mono" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1.5">Privacy Policy</label>
                <textarea value={privacy} onChange={(e) => setPrivacy(e.target.value)} rows={8} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none font-mono" />
              </div>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-gray-800">
            <button onClick={handleSave} className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${saved ? "bg-green-600 text-white" : "bg-blue-600 hover:bg-blue-500 text-white"}`}>
              <Save className="w-4 h-4" />
              {saved ? "Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
