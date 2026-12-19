import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DEFAULT_SITE_CMS,
  loadSiteCms,
  saveSiteCms,
} from "../data/siteCmsStore";
import {
  DEFAULT_PROGRAM_PAGES,
  loadProgramPages,
  saveProgramPages,
} from "../data/programPagesData";
import ProgramPageEditor from "../components/ProgramPageEditor";
import AdminPeopleManager from "../components/AdminPeopleManager";
import { getActivityLog, recordActivity, clearActivityLog } from "../utils/activityLog";
import "./AdminDashboard.css";

const HOME_SECTION_LABELS = {
  hero: "Hero Banner (3D Brain & Network)",
  collaborators: "Our Collaborators Marquee",
  research: "Research Focus Areas Cover",
  projects: "Research Projects Slider",
  academics: "Academic Programs Cover",
  newsEvents: "Latest News & Events",
};

const ALL_TABS = [
  { id: "overview", label: "Overview", perm: "all" },
  { id: "navigation", label: "Navbar & Tab Swap", perm: "navigation" },
  { id: "home", label: "Home & Section Swap", perm: "home" },
  { id: "about", label: "About & Mission/Vision", perm: "about" },
  { id: "people", label: "People & Director", perm: "people" },
  { id: "research", label: "Research Areas", perm: "research" },
  { id: "projects", label: "Projects & White Papers", perm: "projects" },
  { id: "publications", label: "Publications", perm: "publications" },
  { id: "academics", label: "Academics Pages", perm: "academics" },
  { id: "placements", label: "Placements", perm: "placements" },
  { id: "news", label: "News & Events", perm: "news" },
  { id: "contact", label: "Contact Us", perm: "contact" },
  { id: "users", label: "Users & Privileges", perm: "admin" },
];

const PRIVILEGE_KEYS = [
  { key: "navigation", label: "Navbar & Tab Swap" },
  { key: "home", label: "Home & Section Swap" },
  { key: "about", label: "About & Mission/Vision" },
  { key: "people", label: "People & Director" },
  { key: "research", label: "Research Areas" },
  { key: "projects", label: "Projects & White Papers" },
  { key: "publications", label: "Publications" },
  { key: "academics", label: "Academics Pages" },
  { key: "placements", label: "Placements" },
  { key: "news", label: "News & Events" },
  { key: "contact", label: "Contact Us" },
];

function swapItems(arr, index, delta) {
  const target = index + delta;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}

function slugify(str) {
  return (str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || `item-${Date.now()}`;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function ImageField({ label, value, onChange }) {
  const inputRef = useRef(null);
  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    onChange(dataUrl);
  };
  return (
    <div className="adm-field">
      <label>{label}</label>
      <div className="adm-img-row">
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/image-path.jpg or https://..."
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFile}
        />
        <button
          type="button"
          className="adm-btn adm-btn--soft"
          onClick={() => inputRef.current?.click()}
        >
          Upload
        </button>
      </div>
      {value && (
        <div className="adm-img-preview">
          <img src={value} alt="Preview" />
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [cms, setCms] = useState(loadSiteCms);
  const [programPages, setProgramPages] = useState(loadProgramPages);
  const [activeTab, setActiveTab] = useState("overview");
  const [acadSubTab, setAcadSubTab] = useState("ug");
  const [toast, setToast] = useState("");
  const [dirty, setDirty] = useState(false);

  // Sub-editors selection
  const [pubSearch, setPubSearch] = useState("");
  const [editingResearchIdx, setEditingResearchIdx] = useState(0);
  const [editingProjectIdx, setEditingProjectIdx] = useState(0);
  const [editingPubId, setEditingPubId] = useState(null);

  // Users & Activity
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cyberPanelUsers") || "[]");
    } catch {
      return [];
    }
  });
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "content_editor",
    privileges: ["home", "news"],
  });
  const [newAdminPass, setNewAdminPass] = useState("");
  const [activity, setActivity] = useState(getActivityLog);
  const importRef = useRef(null);

  const currentUser = (() => {
    try {
      return JSON.parse(sessionStorage.getItem("adminUser") || "null");
    } catch {
      return null;
    }
  })();

  const isSuperAdmin = !currentUser || currentUser.role === "admin";

  const canAccessTab = (tab) => {
    if (isSuperAdmin) return true;
    if (tab.perm === "all") return true;
    if (tab.perm === "admin") return false;
    const privs = currentUser?.privileges;
    if (Array.isArray(privs) && privs.length > 0) {
      return privs.includes(tab.perm);
    }
    return true;
  };

  useEffect(() => {
    if (sessionStorage.getItem("adminAuth") !== "true") {
      navigate("/cyber-panel", { replace: true });
    }
  }, [navigate]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const cmsRef = useRef(cms);
  cmsRef.current = cms;
  const programPagesRef = useRef(programPages);
  programPagesRef.current = programPages;

  const updateCms = (updater) => {
    const next = typeof updater === "function" ? updater(cmsRef.current) : updater;
    cmsRef.current = next;
    setCms(next);
    const ok = saveSiteCms(next);
    if (!ok) {
      showToast("Storage limit reached — try using a smaller image.");
    }
    setDirty(false);
  };

  const handlePublishAll = () => {
    const ok = saveSiteCms(cmsRef.current);
    saveProgramPages(programPagesRef.current);
    recordActivity({
      user: currentUser?.name || "Admin",
      email: currentUser?.email || "admin",
      role: currentUser?.role || "admin",
      section: activeTab,
      action: `Published changes from ${activeTab} tab`,
    });
    setActivity(getActivityLog());
    setDirty(false);
    showToast(
      ok
        ? "All website changes saved & published live!"
        : "Saved program pages, but main CMS hit browser storage quota."
    );
  };

  const handleProgramPageChange = (key, updatedPage) => {
    const next = { ...programPagesRef.current, [key]: updatedPage };
    programPagesRef.current = next;
    setProgramPages(next);
    saveProgramPages(next);
    showToast(`Saved ${key.toUpperCase()} page changes`);
  };

  const handleResetAll = () => {
    if (!window.confirm("Reset the entire website CMS back to default content & tab order?")) return;
    setCms(DEFAULT_SITE_CMS);
    setProgramPages(DEFAULT_PROGRAM_PAGES);
    cmsRef.current = DEFAULT_SITE_CMS;
    programPagesRef.current = DEFAULT_PROGRAM_PAGES;
    saveSiteCms(DEFAULT_SITE_CMS);
    saveProgramPages(DEFAULT_PROGRAM_PAGES);
    setDirty(false);
    showToast("Website restored to default content.");
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [JSON.stringify({ siteCms: cms, programPages }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `amrita-cyber-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported full CMS backup JSON.");
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (parsed.siteCms) {
        setCms(parsed.siteCms);
        saveSiteCms(parsed.siteCms);
      }
      if (parsed.programPages) {
        setProgramPages(parsed.programPages);
        const legacy = JSON.parse(localStorage.getItem("adminSiteData") || "{}");
        legacy.programPages = parsed.programPages;
        localStorage.setItem("adminSiteData", JSON.stringify(legacy));
        window.dispatchEvent(new Event("adminSiteDataUpdated"));
      }
      setDirty(false);
      showToast("Imported CMS backup successfully!");
    } catch {
      showToast("Invalid JSON backup file.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth");
    sessionStorage.removeItem("adminUser");
    navigate("/cyber-panel");
  };

  const saveUsers = (nextUsers) => {
    setUsers(nextUsers);
    localStorage.setItem("cyberPanelUsers", JSON.stringify(nextUsers));
  };

  const addUserAccount = (e) => {
    e.preventDefault();
    if (!newUser.email.trim() || !newUser.password.trim()) return;
    const created = {
      id: `u-${Date.now()}`,
      name: newUser.name.trim() || newUser.email.split("@")[0],
      email: newUser.email.trim().toLowerCase(),
      password: newUser.password,
      role: newUser.role,
      privileges: newUser.role === "admin" ? PRIVILEGE_KEYS.map((p) => p.key) : newUser.privileges,
      active: true,
    };
    saveUsers([...users, created]);
    setNewUser({ name: "", email: "", password: "", role: "content_editor", privileges: ["home", "news"] });
    showToast(`Added user ${created.email}`);
  };

  const visibleTabs = ALL_TABS.filter(canAccessTab);

  // Selected Research / Project
  const researchList = cms.research?.areas || [];
  const activeResearch = researchList[editingResearchIdx] || researchList[0];

  const projectsList = cms.projects?.items || [];
  const activeProject = projectsList[editingProjectIdx] || projectsList[0];

  const publicationsList = cms.publications?.items || [];
  const filteredPubs = publicationsList.filter((p) => {
    const q = pubSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.title || "").toLowerCase().includes(q) ||
      (p.authors || "").toLowerCase().includes(q) ||
      String(p.year).includes(q) ||
      (p.type || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="adm-shell">
      {/* Sidebar */}
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <img src="/amrita-cyber-logo.jpg" alt="Amrita Cybersecurity" />
          <div>
            <strong>Admin Studio</strong>
            <span>Full Site Control CMS</span>
          </div>
        </div>

        <nav className="adm-nav" aria-label="Admin sections">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`adm-nav-btn${activeTab === tab.id ? " is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          <div className="adm-user-pill">
            <strong>{currentUser?.name || "Admin"}</strong>
            <span>{isSuperAdmin ? "Full Privilege Admin" : "Editor"}</span>
          </div>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={() => navigate("/")}>
            View Live Site ↗
          </button>
          <button type="button" className="adm-btn adm-btn--danger" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="adm-main">
        <header className="adm-topbar">
          <div>
            <h1>{ALL_TABS.find((t) => t.id === activeTab)?.label || "Admin Studio"}</h1>
            <p>Edit any page content, swap navigation tabs, reorder Home sections, and manage privileges.</p>
          </div>
          <div className="adm-topbar-actions">
            {dirty && <span className="adm-unsaved-badge">Unsaved changes</span>}
            <button type="button" className="adm-btn adm-btn--primary" onClick={handlePublishAll}>
              Save &amp; Publish All
            </button>
          </div>
        </header>

        {toast && <div className="adm-toast">{toast}</div>}

        <div className="adm-content">
          {/* ================= OVERVIEW ================= */}
          {activeTab === "overview" && (
            <div className="adm-stack">
              <div className="adm-stats-grid">
                <div className="adm-stat-card" onClick={() => setActiveTab("navigation")}>
                  <span>Navbar Tabs</span>
                  <strong>{cms.navigation?.length || 0}</strong>
                </div>
                <div className="adm-stat-card" onClick={() => setActiveTab("home")}>
                  <span>Home Sections</span>
                  <strong>{cms.home?.sectionOrder?.length || 6}</strong>
                </div>
                <div className="adm-stat-card" onClick={() => setActiveTab("research")}>
                  <span>Research Areas</span>
                  <strong>{researchList.length}</strong>
                </div>
                <div className="adm-stat-card" onClick={() => setActiveTab("projects")}>
                  <span>Projects</span>
                  <strong>{projectsList.length}</strong>
                </div>
                <div className="adm-stat-card" onClick={() => setActiveTab("publications")}>
                  <span>Publications</span>
                  <strong>{publicationsList.length}</strong>
                </div>
                <div className="adm-stat-card" onClick={() => setActiveTab("news")}>
                  <span>News &amp; Events</span>
                  <strong>
                    {(cms.newsEvents?.newsItems?.length || 0) +
                      (cms.newsEvents?.eventItems?.length || 0)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* ================= NAVIGATION & TAB SWAP ================= */}
          {activeTab === "navigation" && (
            <div className="adm-stack">
              <div className="adm-card">
                <div className="adm-card-head">
                  <div>
                    <h2>Top Navigation Tabs &amp; Tab Swap</h2>
                    <p className="adm-muted">
                      Reorder top-level tabs with ↑ / ↓, rename labels, toggle visibility, or edit/swap dropdown items inside any tab.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary"
                    onClick={() =>
                      updateCms((prev) => ({
                        ...prev,
                        navigation: [
                          ...prev.navigation,
                          {
                            key: `tab-${Date.now()}`,
                            label: "New Tab",
                            targetId: `tab-${Date.now()}`,
                            path: "/",
                            hidden: false,
                            children: [],
                          },
                        ],
                      }))
                    }
                  >
                    + Add Top Tab
                  </button>
                </div>

                <div className="adm-list-stack">
                  {(cms.navigation || []).map((tab, idx) => (
                    <div key={tab.key} className={`adm-item-box${tab.hidden ? " is-hidden" : ""}`}>
                      <div className="adm-item-bar">
                        <div className="adm-item-title">
                          <span className="adm-order-pill">#{idx + 1}</span>
                          <strong>{tab.label}</strong>
                          {tab.hidden && <span className="adm-tag adm-tag--warn">Hidden</span>}
                        </div>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: swapItems(prev.navigation, idx, -1),
                              }))
                            }
                            title="Move tab left / up"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === cms.navigation.length - 1}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: swapItems(prev.navigation, idx, 1),
                              }))
                            }
                            title="Move tab right / down"
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: prev.navigation.map((t, i) =>
                                  i === idx ? { ...t, hidden: !t.hidden } : t
                                ),
                              }))
                            }
                          >
                            {tab.hidden ? "Show" : "Hide"}
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: prev.navigation.filter((_, i) => i !== idx),
                              }))
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label>Tab Label</label>
                          <input
                            type="text"
                            value={tab.label}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: prev.navigation.map((t, i) =>
                                  i === idx ? { ...t, label: e.target.value } : t
                                ),
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>Direct Path (when no dropdown items)</label>
                          <input
                            type="text"
                            value={tab.path || ""}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: prev.navigation.map((t, i) =>
                                  i === idx ? { ...t, path: e.target.value } : t
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>

                      {/* Dropdown Children */}
                      <div className="adm-sub-block">
                        <div className="adm-sub-head">
                          <span>Dropdown Sub-Items ({(tab.children || []).length})</span>
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                navigation: prev.navigation.map((t, i) =>
                                  i === idx
                                    ? {
                                        ...t,
                                        children: [
                                          ...(t.children || []),
                                          { id: `sub-${Date.now()}`, title: "New Link", path: "/" },
                                        ],
                                      }
                                    : t
                                ),
                              }))
                            }
                          >
                            + Add Dropdown Item
                          </button>
                        </div>
                        {(tab.children || []).map((sub, sIdx) => (
                          <div key={sub.id || sIdx} className="adm-sub-row">
                            <input
                              type="text"
                              value={sub.title}
                              placeholder="Link title"
                              onChange={(e) =>
                                updateCms((prev) => ({
                                  ...prev,
                                  navigation: prev.navigation.map((t, i) =>
                                    i === idx
                                      ? {
                                          ...t,
                                          children: t.children.map((c, ci) =>
                                            ci === sIdx ? { ...c, title: e.target.value } : c
                                          ),
                                        }
                                      : t
                                  ),
                                }))
                              }
                            />
                            <input
                              type="text"
                              value={sub.path}
                              placeholder="/route"
                              onChange={(e) =>
                                updateCms((prev) => ({
                                  ...prev,
                                  navigation: prev.navigation.map((t, i) =>
                                    i === idx
                                      ? {
                                          ...t,
                                          children: t.children.map((c, ci) =>
                                            ci === sIdx ? { ...c, path: e.target.value } : c
                                          ),
                                        }
                                      : t
                                  ),
                                }))
                              }
                            />
                            <button
                              type="button"
                              className="adm-icon-btn"
                              disabled={sIdx === 0}
                              onClick={() =>
                                updateCms((prev) => ({
                                  ...prev,
                                  navigation: prev.navigation.map((t, i) =>
                                    i === idx
                                      ? { ...t, children: swapItems(t.children, sIdx, -1) }
                                      : t
                                  ),
                                }))
                              }
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              disabled={sIdx === tab.children.length - 1}
                              onClick={() =>
                                updateCms((prev) => ({
                                  ...prev,
                                  navigation: prev.navigation.map((t, i) =>
                                    i === idx
                                      ? { ...t, children: swapItems(t.children, sIdx, 1) }
                                      : t
                                  ),
                                }))
                              }
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              className="adm-btn adm-btn--danger adm-btn--xs"
                              onClick={() =>
                                updateCms((prev) => ({
                                  ...prev,
                                  navigation: prev.navigation.map((t, i) =>
                                    i === idx
                                      ? {
                                          ...t,
                                          children: t.children.filter((_, ci) => ci !== sIdx),
                                        }
                                      : t
                                  ),
                                }))
                              }
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= HOME PAGE & SECTION SWAP ================= */}
          {activeTab === "home" && (
            <div className="adm-stack">
              {/* Complete Home Section Swap */}
              <div className="adm-card">
                <h2>Home Page Section Order (Complete Swap &amp; Visibility)</h2>
                <p className="adm-muted">
                  Swap any Home page section up or down to completely rearrange the Home page layout, or hide/show any section.
                </p>
                <div className="adm-list-stack">
                  {(cms.home?.sectionOrder || []).map((secKey, idx) => {
                    const isHidden = (cms.home?.hiddenSections || []).includes(secKey);
                    return (
                      <div key={secKey} className={`adm-swap-row${isHidden ? " is-hidden" : ""}`}>
                        <div className="adm-item-title">
                          <span className="adm-order-pill">#{idx + 1}</span>
                          <strong>{HOME_SECTION_LABELS[secKey] || secKey}</strong>
                          {isHidden && <span className="adm-tag adm-tag--warn">Hidden</span>}
                        </div>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                home: {
                                  ...prev.home,
                                  sectionOrder: swapItems(prev.home.sectionOrder, idx, -1),
                                },
                              }))
                            }
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === cms.home.sectionOrder.length - 1}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                home: {
                                  ...prev.home,
                                  sectionOrder: swapItems(prev.home.sectionOrder, idx, 1),
                                },
                              }))
                            }
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => {
                                const hidden = new Set(prev.home.hiddenSections || []);
                                if (hidden.has(secKey)) hidden.delete(secKey);
                                else hidden.add(secKey);
                                return {
                                  ...prev,
                                  home: { ...prev.home, hiddenSections: Array.from(hidden) },
                                };
                              })
                            }
                          >
                            {isHidden ? "Show Section" : "Hide Section"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hero Editor */}
              <div className="adm-card">
                <h2>Hero Banner Content</h2>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Line 1</label>
                    <input
                      type="text"
                      value={cms.home.hero.line1}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: { ...prev.home, hero: { ...prev.home.hero, line1: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Line 2 (Cyan Accent)</label>
                    <input
                      type="text"
                      value={cms.home.hero.line2Accent}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: { ...prev.home, hero: { ...prev.home.hero, line2Accent: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Line 3</label>
                    <input
                      type="text"
                      value={cms.home.hero.line3}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: { ...prev.home, hero: { ...prev.home.hero, line3: e.target.value } },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Line 4</label>
                    <input
                      type="text"
                      value={cms.home.hero.line4}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: { ...prev.home, hero: { ...prev.home.hero, line4: e.target.value } },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="adm-field">
                  <label>Hero Statement</label>
                  <textarea
                    rows="2"
                    value={cms.home.hero.statement}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        home: { ...prev.home, hero: { ...prev.home.hero, statement: e.target.value } },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Hero 3D Visual Image"
                  value={cms.home.hero.image}
                  onChange={(val) =>
                    updateCms((prev) => ({
                      ...prev,
                      home: { ...prev.home, hero: { ...prev.home.hero, image: val } },
                    }))
                  }
                />
              </div>

              {/* Collaborators */}
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Our Collaborators (Logos &amp; Swap Order)</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={() =>
                      updateCms((prev) => ({
                        ...prev,
                        home: {
                          ...prev.home,
                          collaborators: [
                            ...prev.home.collaborators,
                            { id: `col-${Date.now()}`, name: "New Partner", fullName: "Partner Name", logo: "/logos/dst.png", url: "https://" },
                          ],
                        },
                      }))
                    }
                  >
                    + Add Collaborator
                  </button>
                </div>
                <div className="adm-field">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    value={cms.home.collaboratorsHeading}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        home: { ...prev.home, collaboratorsHeading: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="adm-list-stack">
                  {(cms.home.collaborators || []).map((col, idx) => (
                    <div key={col.id || idx} className="adm-item-box">
                      <div className="adm-item-bar">
                        <strong>{col.name}</strong>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                home: { ...prev.home, collaborators: swapItems(prev.home.collaborators, idx, -1) },
                              }))
                            }
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === cms.home.collaborators.length - 1}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                home: { ...prev.home, collaborators: swapItems(prev.home.collaborators, idx, 1) },
                              }))
                            }
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                home: {
                                  ...prev.home,
                                  collaborators: prev.home.collaborators.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <div className="adm-grid-3">
                        <div className="adm-field">
                          <label>Name</label>
                          <input
                            type="text"
                            value={col.name}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                home: {
                                  ...prev.home,
                                  collaborators: prev.home.collaborators.map((c, i) =>
                                    i === idx ? { ...c, name: e.target.value } : c
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>Website URL</label>
                          <input
                            type="url"
                            value={col.url}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                home: {
                                  ...prev.home,
                                  collaborators: prev.home.collaborators.map((c, i) =>
                                    i === idx ? { ...c, url: e.target.value } : c
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <ImageField
                          label="Logo Image"
                          value={col.logo}
                          onChange={(val) =>
                            updateCms((prev) => ({
                              ...prev,
                              home: {
                                ...prev.home,
                                collaborators: prev.home.collaborators.map((c, i) =>
                                  i === idx ? { ...c, logo: val } : c
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Home Academics Section Cover */}
              <div className="adm-card">
                <h2>Home Academic Programs Cover</h2>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Heading Prefix</label>
                    <input
                      type="text"
                      value={cms.home.academicsSection.headingPrefix}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: {
                            ...prev.home,
                            academicsSection: { ...prev.home.academicsSection, headingPrefix: e.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Heading Accent</label>
                    <input
                      type="text"
                      value={cms.home.academicsSection.headingAccent}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          home: {
                            ...prev.home,
                            academicsSection: { ...prev.home.academicsSection, headingAccent: e.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="adm-field">
                  <label>Description</label>
                  <textarea
                    rows="2"
                    value={cms.home.academicsSection.description}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        home: {
                          ...prev.home,
                          academicsSection: { ...prev.home.academicsSection, description: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Academic Programs Cover Image"
                  value={cms.home.academicsSection.image}
                  onChange={(val) =>
                    updateCms((prev) => ({
                      ...prev,
                      home: {
                        ...prev.home,
                        academicsSection: { ...prev.home.academicsSection, image: val },
                      },
                    }))
                  }
                />
                <div className="adm-sub-block">
                  <div className="adm-sub-head">
                    <span>Program Rows (Swap / Edit)</span>
                  </div>
                  {(cms.home.academicsSection.links || []).map((lnk, idx) => (
                    <div key={lnk.id || idx} className="adm-sub-row">
                      <input
                        type="text"
                        value={lnk.label}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            home: {
                              ...prev.home,
                              academicsSection: {
                                ...prev.home.academicsSection,
                                links: prev.home.academicsSection.links.map((l, i) =>
                                  i === idx ? { ...l, label: e.target.value } : l
                                ),
                              },
                            },
                          }))
                        }
                      />
                      <input
                        type="text"
                        value={lnk.path}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            home: {
                              ...prev.home,
                              academicsSection: {
                                ...prev.home.academicsSection,
                                links: prev.home.academicsSection.links.map((l, i) =>
                                  i === idx ? { ...l, path: e.target.value } : l
                                ),
                              },
                            },
                          }))
                        }
                      />
                      <button
                        type="button"
                        className="adm-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            home: {
                              ...prev.home,
                              academicsSection: {
                                ...prev.home.academicsSection,
                                links: swapItems(prev.home.academicsSection.links, idx, -1),
                              },
                            },
                          }))
                        }
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="adm-icon-btn"
                        disabled={idx === cms.home.academicsSection.links.length - 1}
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            home: {
                              ...prev.home,
                              academicsSection: {
                                ...prev.home.academicsSection,
                                links: swapItems(prev.home.academicsSection.links, idx, 1),
                              },
                            },
                          }))
                        }
                      >
                        ↓
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= ABOUT & MISSION/VISION ================= */}
          {activeTab === "about" && (
            <div className="adm-stack">
              <div className="adm-card">
                <h2>About Us Overview</h2>
                <div className="adm-field">
                  <label>Overview Heading</label>
                  <input
                    type="text"
                    value={cms.about.overviewHeading}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, overviewHeading: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Overview Text</label>
                  <textarea
                    rows="4"
                    value={cms.about.overviewText}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, overviewText: e.target.value },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Right-Side 3D Overview Image"
                  value={cms.about.overviewImage}
                  onChange={(val) =>
                    updateCms((prev) => ({
                      ...prev,
                      about: { ...prev.about, overviewImage: val },
                    }))
                  }
                />
              </div>

              <div className="adm-card">
                <h2>Our Mission Slide</h2>
                <div className="adm-field">
                  <label>Title</label>
                  <input
                    type="text"
                    value={cms.about.mission.title}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, mission: { ...prev.about.mission, title: e.target.value } },
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Mission Description</label>
                  <textarea
                    rows="3"
                    value={cms.about.mission.description}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, mission: { ...prev.about.mission, description: e.target.value } },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Mission 3D Artwork"
                  value={cms.about.mission.image}
                  onChange={(val) =>
                    updateCms((prev) => ({
                      ...prev,
                      about: { ...prev.about, mission: { ...prev.about.mission, image: val } },
                    }))
                  }
                />
              </div>

              <div className="adm-card">
                <h2>Our Vision Slide</h2>
                <div className="adm-field">
                  <label>Title</label>
                  <input
                    type="text"
                    value={cms.about.vision.title}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, vision: { ...prev.about.vision, title: e.target.value } },
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Vision Description</label>
                  <textarea
                    rows="3"
                    value={cms.about.vision.description}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        about: { ...prev.about, vision: { ...prev.about.vision, description: e.target.value } },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Vision 3D Artwork"
                  value={cms.about.vision.image}
                  onChange={(val) =>
                    updateCms((prev) => ({
                      ...prev,
                      about: { ...prev.about, vision: { ...prev.about.vision, image: val } },
                    }))
                  }
                />
                <div className="adm-sub-block">
                  <div className="adm-sub-head">
                    <span>Vision Points (&quot;Specifically:&quot;)</span>
                    <button
                      type="button"
                      className="adm-btn adm-btn--soft adm-btn--xs"
                      onClick={() =>
                        updateCms((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            vision: {
                              ...prev.about.vision,
                              pillars: [...(prev.about.vision.pillars || []), "New vision point"],
                            },
                          },
                        }))
                      }
                    >
                      + Add Point
                    </button>
                  </div>
                  {(cms.about.vision.pillars || []).map((pt, idx) => (
                    <div key={idx} className="adm-sub-row">
                      <input
                        type="text"
                        value={pt}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              vision: {
                                ...prev.about.vision,
                                pillars: prev.about.vision.pillars.map((p, i) =>
                                  i === idx ? e.target.value : p
                                ),
                              },
                            },
                          }))
                        }
                      />
                      <button
                        type="button"
                        className="adm-icon-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              vision: {
                                ...prev.about.vision,
                                pillars: swapItems(prev.about.vision.pillars, idx, -1),
                              },
                            },
                          }))
                        }
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="adm-icon-btn"
                        disabled={idx === cms.about.vision.pillars.length - 1}
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              vision: {
                                ...prev.about.vision,
                                pillars: swapItems(prev.about.vision.pillars, idx, 1),
                              },
                            },
                          }))
                        }
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="adm-btn adm-btn--danger adm-btn--xs"
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            about: {
                              ...prev.about,
                              vision: {
                                ...prev.about.vision,
                                pillars: prev.about.vision.pillars.filter((_, i) => i !== idx),
                              },
                            },
                          }))
                        }
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= PEOPLE & DIRECTOR ================= */}
          {activeTab === "people" && (
            <div className="adm-stack">
              <div className="adm-card">
                <h2>Director Profile</h2>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={cms.director.name}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          director: { ...prev.director, name: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Primary Role / Title</label>
                    <input
                      type="text"
                      value={cms.director.role}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          director: { ...prev.director, role: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="adm-field">
                  <label>Biography</label>
                  <textarea
                    rows="4"
                    value={cms.director.bio}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        director: { ...prev.director, bio: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="adm-grid-2">
                  <ImageField
                    label="Director Portrait Photo"
                    value={cms.director.image}
                    onChange={(val) =>
                      updateCms((prev) => ({
                        ...prev,
                        director: { ...prev.director, image: val },
                      }))
                    }
                  />
                  <div className="adm-field">
                    <label>Faculty Profile URL</label>
                    <input
                      type="url"
                      value={cms.director.profileUrl}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          director: { ...prev.director, profileUrl: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="adm-sub-block">
                  <div className="adm-sub-head">
                    <span>Leadership Roles / Affiliations</span>
                    <button
                      type="button"
                      className="adm-btn adm-btn--soft adm-btn--xs"
                      onClick={() =>
                        updateCms((prev) => ({
                          ...prev,
                          director: {
                            ...prev.director,
                            affiliations: [...(prev.director.affiliations || []), "New affiliation"],
                          },
                        }))
                      }
                    >
                      + Add Role
                    </button>
                  </div>
                  {(cms.director.affiliations || []).map((aff, idx) => (
                    <div key={idx} className="adm-sub-row">
                      <input
                        type="text"
                        value={aff}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            director: {
                              ...prev.director,
                              affiliations: prev.director.affiliations.map((a, i) =>
                                i === idx ? e.target.value : a
                              ),
                            },
                          }))
                        }
                      />
                      <button
                        type="button"
                        className="adm-btn adm-btn--danger adm-btn--xs"
                        onClick={() =>
                          updateCms((prev) => ({
                            ...prev,
                            director: {
                              ...prev.director,
                              affiliations: prev.director.affiliations.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <AdminPeopleManager
                profiles={cms.peopleProfiles}
                onChangeProfiles={(nextProfiles) =>
                  updateCms((prev) => ({
                    ...prev,
                    peopleProfiles: nextProfiles,
                  }))
                }
              />

              <div className="adm-card">
                <h2>Chancellor Section (Leadership Page)</h2>
                <ProgramPageEditor
                  programKey="leadership"
                  page={programPages.leadership}
                  onChangePage={(updated) => handleProgramPageChange("leadership", updated)}
                  onSavePage={(updated) => handleProgramPageChange("leadership", updated)}
                  onResetPage={() => handleProgramPageChange("leadership", DEFAULT_PROGRAM_PAGES.leadership)}
                  showToast={showToast}
                />
              </div>
            </div>
          )}

          {/* ================= RESEARCH FOCUS AREAS ================= */}
          {activeTab === "research" && (
            <div className="adm-split-editor">
              <div className="adm-card adm-list-pane">
                <div className="adm-card-head">
                  <h2>Research Areas ({researchList.length})</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={() => {
                      const nextItem = {
                        id: Date.now(),
                        slug: `research-area-${Date.now()}`,
                        category: "AI & Autonomous Systems",
                        image: "/research/agentic-ai.jpg",
                        title: "New Research Focus Area",
                        shortDesc: "Concise summary of this research area.",
                        fullDesc: "Detailed official description of this research focus area.",
                        keyAreasHeading: "Key Areas of Research",
                        keyAreas: [],
                      };
                      updateCms((prev) => ({
                        ...prev,
                        research: { ...prev.research, areas: [...prev.research.areas, nextItem] },
                      }));
                      setEditingResearchIdx(researchList.length);
                    }}
                  >
                    + Add Area
                  </button>
                </div>
                <div className="adm-list-stack">
                  {researchList.map((area, idx) => (
                    <div
                      key={area.id || area.slug}
                      className={`adm-select-row${idx === editingResearchIdx ? " is-selected" : ""}`}
                      onClick={() => setEditingResearchIdx(idx)}
                    >
                      <span className="adm-order-pill">#{idx + 1}</span>
                      <span className="adm-select-title">{area.title}</span>
                      <div className="adm-item-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="adm-icon-btn"
                          disabled={idx === 0}
                          onClick={() => {
                            updateCms((prev) => ({
                              ...prev,
                              research: { ...prev.research, areas: swapItems(prev.research.areas, idx, -1) },
                            }));
                            setEditingResearchIdx(Math.max(0, idx - 1));
                          }}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="adm-icon-btn"
                          disabled={idx === researchList.length - 1}
                          onClick={() => {
                            updateCms((prev) => ({
                              ...prev,
                              research: { ...prev.research, areas: swapItems(prev.research.areas, idx, 1) },
                            }));
                            setEditingResearchIdx(Math.min(researchList.length - 1, idx + 1));
                          }}
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {activeResearch && (
                <div className="adm-card">
                  <div className="adm-card-head">
                    <h2>Edit Research Area</h2>
                    <button
                      type="button"
                      className="adm-btn adm-btn--danger adm-btn--xs"
                      onClick={() => {
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.filter((_, i) => i !== editingResearchIdx),
                          },
                        }));
                        setEditingResearchIdx(0);
                      }}
                    >
                      Delete Area
                    </button>
                  </div>
                  <div className="adm-field">
                    <label>Title</label>
                    <input
                      type="text"
                      value={activeResearch.title}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.map((a, i) =>
                              i === editingResearchIdx ? { ...a, title: e.target.value } : a
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-grid-2">
                    <div className="adm-field">
                      <label>Category</label>
                      <select
                        value={activeResearch.category}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            research: {
                              ...prev.research,
                              areas: prev.research.areas.map((a, i) =>
                                i === editingResearchIdx ? { ...a, category: e.target.value } : a
                              ),
                            },
                          }))
                        }
                      >
                        {(cms.research.categories || []).filter((c) => c !== "All").map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="adm-field">
                      <label>URL Slug</label>
                      <input
                        type="text"
                        value={activeResearch.slug}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            research: {
                              ...prev.research,
                              areas: prev.research.areas.map((a, i) =>
                                i === editingResearchIdx ? { ...a, slug: slugify(e.target.value) } : a
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                  <ImageField
                    label="Cover Image"
                    value={activeResearch.image}
                    onChange={(val) =>
                      updateCms((prev) => ({
                        ...prev,
                        research: {
                          ...prev.research,
                          areas: prev.research.areas.map((a, i) =>
                            i === editingResearchIdx ? { ...a, image: val } : a
                          ),
                        },
                      }))
                    }
                  />
                  <div className="adm-field">
                    <label>Short Card Description</label>
                    <textarea
                      rows="2"
                      value={activeResearch.shortDesc}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.map((a, i) =>
                              i === editingResearchIdx ? { ...a, shortDesc: e.target.value } : a
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Full Detail Page Description</label>
                    <textarea
                      rows="5"
                      value={activeResearch.fullDesc}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.map((a, i) =>
                              i === editingResearchIdx ? { ...a, fullDesc: e.target.value } : a
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Bullet Section Heading</label>
                    <input
                      type="text"
                      value={activeResearch.keyAreasHeading || "Key Areas of Research"}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.map((a, i) =>
                              i === editingResearchIdx ? { ...a, keyAreasHeading: e.target.value } : a
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Key Areas / Scope Points (one per line)</label>
                    <textarea
                      rows="5"
                      value={(activeResearch.keyAreas || []).join("\n")}
                      onChange={(e) =>
                        updateCms((prev) => ({
                          ...prev,
                          research: {
                            ...prev.research,
                            areas: prev.research.areas.map((a, i) =>
                              i === editingResearchIdx
                                ? {
                                    ...a,
                                    keyAreas: e.target.value
                                      .split("\n")
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : a
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= PROJECTS & WHITE PAPERS ================= */}
          {activeTab === "projects" && (
            <div className="adm-stack">
              <div className="adm-split-editor">
                <div className="adm-card adm-list-pane">
                  <div className="adm-card-head">
                    <h2>Projects ({projectsList.length})</h2>
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary adm-btn--xs"
                      onClick={() => {
                        const nextProj = {
                          id: Date.now(),
                          slug: `project-${Date.now()}`,
                          category: "AI & Safety",
                          status: "Active Research",
                          domain: "Cybersecurity",
                          image: "/research/agentic-ai.jpg",
                          title: "New Research Project",
                          desc: "Concise project summary.",
                          overview: "Full project overview.",
                          objectives: ["Key project objective"],
                          impact: "Expected research impact.",
                        };
                        updateCms((prev) => ({
                          ...prev,
                          projects: { ...prev.projects, items: [...prev.projects.items, nextProj] },
                        }));
                        setEditingProjectIdx(projectsList.length);
                      }}
                    >
                      + Add Project
                    </button>
                  </div>
                  <div className="adm-list-stack">
                    {projectsList.map((proj, idx) => (
                      <div
                        key={proj.id || proj.slug}
                        className={`adm-select-row${idx === editingProjectIdx ? " is-selected" : ""}`}
                        onClick={() => setEditingProjectIdx(idx)}
                      >
                        <span className="adm-order-pill">#{idx + 1}</span>
                        <span className="adm-select-title">{proj.title}</span>
                        <div className="adm-item-actions" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() => {
                              updateCms((prev) => ({
                                ...prev,
                                projects: { ...prev.projects, items: swapItems(prev.projects.items, idx, -1) },
                              }));
                              setEditingProjectIdx(Math.max(0, idx - 1));
                            }}
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === projectsList.length - 1}
                            onClick={() => {
                              updateCms((prev) => ({
                                ...prev,
                                projects: { ...prev.projects, items: swapItems(prev.projects.items, idx, 1) },
                              }));
                              setEditingProjectIdx(Math.min(projectsList.length - 1, idx + 1));
                            }}
                          >
                            ↓
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {activeProject && (
                  <div className="adm-card">
                    <div className="adm-card-head">
                      <h2>Edit Project</h2>
                      <button
                        type="button"
                        className="adm-btn adm-btn--danger adm-btn--xs"
                        onClick={() => {
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.filter((_, i) => i !== editingProjectIdx),
                            },
                          }));
                          setEditingProjectIdx(0);
                        }}
                      >
                        Delete Project
                      </button>
                    </div>
                    <div className="adm-field">
                      <label>Project Title</label>
                      <input
                        type="text"
                        value={activeProject.title}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.map((p, i) =>
                                i === editingProjectIdx ? { ...p, title: e.target.value } : p
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="adm-grid-3">
                      <div className="adm-field">
                        <label>Category</label>
                        <select
                          value={activeProject.category}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                items: prev.projects.items.map((p, i) =>
                                  i === editingProjectIdx ? { ...p, category: e.target.value } : p
                                ),
                              },
                            }))
                          }
                        >
                          {(cms.projects.categories || []).filter((c) => c !== "All").map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div className="adm-field">
                        <label>Domain</label>
                        <input
                          type="text"
                          value={activeProject.domain || ""}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                items: prev.projects.items.map((p, i) =>
                                  i === editingProjectIdx ? { ...p, domain: e.target.value } : p
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="adm-field">
                        <label>Status</label>
                        <input
                          type="text"
                          value={activeProject.status || ""}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                items: prev.projects.items.map((p, i) =>
                                  i === editingProjectIdx ? { ...p, status: e.target.value } : p
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                    </div>
                    <ImageField
                      label="Project Cover Image"
                      value={activeProject.image}
                      onChange={(val) =>
                        updateCms((prev) => ({
                          ...prev,
                          projects: {
                            ...prev.projects,
                            items: prev.projects.items.map((p, i) =>
                              i === editingProjectIdx ? { ...p, image: val } : p
                            ),
                          },
                        }))
                      }
                    />
                    <div className="adm-field">
                      <label>Short Card Summary</label>
                      <textarea
                        rows="2"
                        value={activeProject.desc}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.map((p, i) =>
                                i === editingProjectIdx ? { ...p, desc: e.target.value } : p
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label>Detailed Overview</label>
                      <textarea
                        rows="3"
                        value={activeProject.overview || ""}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.map((p, i) =>
                                i === editingProjectIdx ? { ...p, overview: e.target.value } : p
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label>Research Impact</label>
                      <textarea
                        rows="2"
                        value={activeProject.impact || ""}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.map((p, i) =>
                                i === editingProjectIdx ? { ...p, impact: e.target.value } : p
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label>Key Objectives (one per line)</label>
                      <textarea
                        rows="4"
                        value={(activeProject.objectives || []).join("\n")}
                        onChange={(e) =>
                          updateCms((prev) => ({
                            ...prev,
                            projects: {
                              ...prev.projects,
                              items: prev.projects.items.map((p, i) =>
                                i === editingProjectIdx
                                  ? {
                                      ...p,
                                      objectives: e.target.value
                                        .split("\n")
                                        .map((s) => s.trim())
                                        .filter(Boolean),
                                    }
                                  : p
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* White Papers */}
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>White Papers</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={() =>
                      updateCms((prev) => ({
                        ...prev,
                        projects: {
                          ...prev.projects,
                          whitePapers: [
                            ...(prev.projects.whitePapers || []),
                            {
                              id: `wp-${Date.now()}`,
                              title: "New White Paper",
                              year: "2026",
                              thematicArea: "AI Safety & Governance",
                              badgeTheme: "cyan",
                              authors: "Dr. Sivaramakrishnan R. Guruvayur, Dr. Krishnashree Achuthan",
                              leadAuthor: "Dr. Sivaramakrishnan R. Guruvayur",
                              desc: "White paper description.",
                              pdfUrl: "",
                            },
                          ],
                        },
                      }))
                    }
                  >
                    + Add White Paper
                  </button>
                </div>
                <div className="adm-list-stack">
                  {(cms.projects.whitePapers || []).map((wp, idx) => (
                    <div key={idx} className="adm-item-box">
                      <div className="adm-item-bar">
                        <strong>{wp.title}</strong>
                        <button
                          type="button"
                          className="adm-btn adm-btn--danger adm-btn--xs"
                          onClick={() =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                whitePapers: prev.projects.whitePapers.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                        >
                          Delete
                        </button>
                      </div>
                      <div className="adm-field">
                        <label>Title</label>
                        <input
                          type="text"
                          value={wp.title}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                whitePapers: prev.projects.whitePapers.map((w, i) =>
                                  i === idx ? { ...w, title: e.target.value } : w
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label>Year</label>
                          <input
                            type="text"
                            value={wp.year || ""}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                projects: {
                                  ...prev.projects,
                                  whitePapers: prev.projects.whitePapers.map((w, i) =>
                                    i === idx ? { ...w, year: e.target.value } : w
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>Thematic Area</label>
                          <input
                            type="text"
                            value={wp.thematicArea || ""}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                projects: {
                                  ...prev.projects,
                                  whitePapers: prev.projects.whitePapers.map((w, i) =>
                                    i === idx ? { ...w, thematicArea: e.target.value } : w
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label>Authors</label>
                          <input
                            type="text"
                            value={wp.authors || ""}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                projects: {
                                  ...prev.projects,
                                  whitePapers: prev.projects.whitePapers.map((w, i) =>
                                    i === idx ? { ...w, authors: e.target.value } : w
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>PDF URL</label>
                          <input
                            type="text"
                            value={wp.pdfUrl || ""}
                            placeholder="/whitepapers/report.pdf or https://..."
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                projects: {
                                  ...prev.projects,
                                  whitePapers: prev.projects.whitePapers.map((w, i) =>
                                    i === idx ? { ...w, pdfUrl: e.target.value } : w
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="adm-field">
                        <label>Description</label>
                        <textarea
                          rows="2"
                          value={wp.desc}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              projects: {
                                ...prev.projects,
                                whitePapers: prev.projects.whitePapers.map((w, i) =>
                                  i === idx ? { ...w, desc: e.target.value } : w
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= PUBLICATIONS ================= */}
          {activeTab === "publications" && (
            <div className="adm-card">
              <div className="adm-card-head">
                <div>
                  <h2>Publications ({publicationsList.length})</h2>
                  <p className="adm-muted">Add, edit, delete, or re-categorize 2020–2026 papers and full abstracts.</p>
                </div>
                <button
                  type="button"
                  className="adm-btn adm-btn--primary"
                  onClick={() => {
                    const id = `pub-${Date.now()}`;
                    const next = {
                      id,
                      title: "New Research Publication",
                      authors: "Krishnashree Achuthan",
                      year: 2026,
                      venue: "Journal / Conference Name",
                      type: "Articles",
                      researchArea: "Cybersecurity & AI",
                      abstract: "Full abstract of the paper.",
                      doi: "",
                      url: "",
                    };
                    updateCms((prev) => ({
                      ...prev,
                      publications: { ...prev.publications, items: [next, ...prev.publications.items] },
                    }));
                    setEditingPubId(id);
                  }}
                >
                  + Add Publication
                </button>
              </div>

              <div className="adm-field">
                <input
                  type="search"
                  placeholder="Search publications by title, author, year, or type..."
                  value={pubSearch}
                  onChange={(e) => setPubSearch(e.target.value)}
                />
              </div>

              <div className="adm-list-stack">
                {filteredPubs.map((pub) => {
                  const isOpen = editingPubId === pub.id;
                  return (
                    <div key={pub.id} className="adm-item-box">
                      <div className="adm-item-bar">
                        <div className="adm-item-title">
                          <span className="adm-order-pill">{pub.year}</span>
                          <span className="adm-tag">{pub.type}</span>
                          <strong>{pub.title}</strong>
                        </div>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() => setEditingPubId(isOpen ? null : pub.id)}
                          >
                            {isOpen ? "Close" : "Edit"}
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                publications: {
                                  ...prev.publications,
                                  items: prev.publications.items.filter((p) => p.id !== pub.id),
                                },
                              }))
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="adm-sub-block">
                          <div className="adm-field">
                            <label>Title</label>
                            <input
                              type="text"
                              value={pub.title}
                              onChange={(e) =>
                                updateCms((prev) => ({
                                  ...prev,
                                  publications: {
                                    ...prev.publications,
                                    items: prev.publications.items.map((p) =>
                                      p.id === pub.id ? { ...p, title: e.target.value } : p
                                    ),
                                  },
                                }))
                              }
                            />
                          </div>
                          <div className="adm-grid-3">
                            <div className="adm-field">
                              <label>Year</label>
                              <input
                                type="number"
                                value={pub.year}
                                onChange={(e) =>
                                  updateCms((prev) => ({
                                    ...prev,
                                    publications: {
                                      ...prev.publications,
                                      items: prev.publications.items.map((p) =>
                                        p.id === pub.id ? { ...p, year: Number(e.target.value) } : p
                                      ),
                                    },
                                  }))
                                }
                              />
                            </div>
                            <div className="adm-field">
                              <label>Type</label>
                              <select
                                value={pub.type}
                                onChange={(e) =>
                                  updateCms((prev) => ({
                                    ...prev,
                                    publications: {
                                      ...prev.publications,
                                      items: prev.publications.items.map((p) =>
                                        p.id === pub.id ? { ...p, type: e.target.value } : p
                                      ),
                                    },
                                  }))
                                }
                              >
                                {["Articles", "Reviews", "Conference", "Book chapter"].map((t) => (
                                  <option key={t} value={t}>{t}</option>
                                ))}
                              </select>
                            </div>
                            <div className="adm-field">
                              <label>DOI</label>
                              <input
                                type="text"
                                value={pub.doi || ""}
                                onChange={(e) =>
                                  updateCms((prev) => ({
                                    ...prev,
                                    publications: {
                                      ...prev.publications,
                                      items: prev.publications.items.map((p) =>
                                        p.id === pub.id
                                          ? {
                                              ...p,
                                              doi: e.target.value,
                                              url: e.target.value ? `https://doi.org/${e.target.value}` : p.url,
                                            }
                                          : p
                                      ),
                                    },
                                  }))
                                }
                              />
                            </div>
                          </div>
                          <div className="adm-grid-2">
                            <div className="adm-field">
                              <label>Authors</label>
                              <input
                                type="text"
                                value={pub.authors}
                                onChange={(e) =>
                                  updateCms((prev) => ({
                                    ...prev,
                                    publications: {
                                      ...prev.publications,
                                      items: prev.publications.items.map((p) =>
                                        p.id === pub.id ? { ...p, authors: e.target.value } : p
                                      ),
                                    },
                                  }))
                                }
                              />
                            </div>
                            <div className="adm-field">
                              <label>Journal / Venue</label>
                              <input
                                type="text"
                                value={pub.venue}
                                onChange={(e) =>
                                  updateCms((prev) => ({
                                    ...prev,
                                    publications: {
                                      ...prev.publications,
                                      items: prev.publications.items.map((p) =>
                                        p.id === pub.id ? { ...p, venue: e.target.value } : p
                                      ),
                                    },
                                  }))
                                }
                              />
                            </div>
                          </div>
                          <div className="adm-field">
                            <label>Full Abstract</label>
                            <textarea
                              rows="5"
                              value={pub.abstract || ""}
                              onChange={(e) =>
                                updateCms((prev) => ({
                                  ...prev,
                                  publications: {
                                    ...prev.publications,
                                    items: prev.publications.items.map((p) =>
                                      p.id === pub.id ? { ...p, abstract: e.target.value } : p
                                    ),
                                  },
                                }))
                              }
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= ACADEMICS PAGES ================= */}
          {activeTab === "academics" && (
            <div className="adm-card">
              <div className="adm-pill-tabs">
                {[
                  { key: "ug", label: "Undergraduate (B.Tech.)" },
                  { key: "pg", label: "Postgraduate (M.Tech.)" },
                  { key: "online", label: "Online MCA" },
                  { key: "phd", label: "PhD Programme" },
                  { key: "placements", label: "Placements" },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className={`adm-pill-tab${acadSubTab === t.key ? " is-active" : ""}`}
                    onClick={() => setAcadSubTab(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <ProgramPageEditor
                programKey={acadSubTab}
                page={programPages[acadSubTab]}
                onChangePage={(updated) => handleProgramPageChange(acadSubTab, updated)}
                onSavePage={(updated) => handleProgramPageChange(acadSubTab, updated)}
                onResetPage={() => handleProgramPageChange(acadSubTab, DEFAULT_PROGRAM_PAGES[acadSubTab])}
                showToast={showToast}
              />
            </div>
          )}

          {/* ================= PLACEMENTS PAGE ================= */}
          {activeTab === "placements" && (
            <div className="adm-stack">
              <div className="adm-card">
                <div className="adm-card-head">
                  <div>
                    <h2>Placements Page — Full Content &amp; Sections Manager</h2>
                    <p className="adm-help" style={{ margin: "4px 0 0" }}>
                      Edit Placement Overview, upload or change images, add new sections, add/edit/reorder/delete cards, or hide/show any block.
                    </p>
                  </div>
                </div>
                <ProgramPageEditor
                  programKey="placements"
                  page={programPages.placements}
                  onChangePage={(updated) => handleProgramPageChange("placements", updated)}
                  onSavePage={(updated) => handleProgramPageChange("placements", updated)}
                  onResetPage={() => handleProgramPageChange("placements", DEFAULT_PROGRAM_PAGES.placements)}
                  showToast={showToast}
                />
              </div>
            </div>
          )}

          {/* ================= NEWS & EVENTS ================= */}
          {activeTab === "news" && (
            <div className="adm-stack">
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Latest News ({cms.newsEvents.newsItems.length})</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={() =>
                      updateCms((prev) => ({
                        ...prev,
                        newsEvents: {
                          ...prev.newsEvents,
                          newsItems: [
                            {
                              id: `n-${Date.now()}`,
                              date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
                              title: "New News Article",
                              excerpt: "Summary of the news announcement.",
                              tag: "Research",
                              image: "/research/agentic-ai.jpg",
                              url: "",
                              hidden: false,
                            },
                            ...prev.newsEvents.newsItems,
                          ],
                        },
                      }))
                    }
                  >
                    + Add News
                  </button>
                </div>
                <div className="adm-list-stack">
                  {cms.newsEvents.newsItems.map((item, idx) => (
                    <div key={item.id || idx} className={`adm-item-box${item.hidden ? " is-hidden" : ""}`}>
                      <div className="adm-item-bar">
                        <strong>{item.title}</strong>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: { ...prev.newsEvents, newsItems: swapItems(prev.newsEvents.newsItems, idx, -1) },
                              }))
                            }
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === cms.newsEvents.newsItems.length - 1}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: { ...prev.newsEvents, newsItems: swapItems(prev.newsEvents.newsItems, idx, 1) },
                              }))
                            }
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                    i === idx ? { ...n, hidden: !n.hidden } : n
                                  ),
                                },
                              }))
                            }
                          >
                            {item.hidden ? "Show" : "Hide"}
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  newsItems: prev.newsEvents.newsItems.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <div className="adm-grid-3">
                        <div className="adm-field">
                          <label>Date</label>
                          <input
                            type="text"
                            value={item.date}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                    i === idx ? { ...n, date: e.target.value } : n
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>Tag</label>
                          <input
                            type="text"
                            value={item.tag}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                    i === idx ? { ...n, tag: e.target.value } : n
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>External Article URL</label>
                          <input
                            type="url"
                            value={item.url || ""}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                    i === idx ? { ...n, url: e.target.value } : n
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="adm-field">
                        <label>Headline</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              newsEvents: {
                                ...prev.newsEvents,
                                newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                  i === idx ? { ...n, title: e.target.value } : n
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="adm-field">
                        <label>Excerpt</label>
                        <textarea
                          rows="2"
                          value={item.excerpt}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              newsEvents: {
                                ...prev.newsEvents,
                                newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                  i === idx ? { ...n, excerpt: e.target.value } : n
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <ImageField
                        label="Cover Image"
                        value={item.image}
                        onChange={(val) =>
                          updateCms((prev) => ({
                            ...prev,
                            newsEvents: {
                              ...prev.newsEvents,
                              newsItems: prev.newsEvents.newsItems.map((n, i) =>
                                i === idx ? { ...n, image: val } : n
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Signature Events ({cms.newsEvents.eventItems.length})</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={() =>
                      updateCms((prev) => ({
                        ...prev,
                        newsEvents: {
                          ...prev.newsEvents,
                          eventItems: [
                            ...prev.newsEvents.eventItems,
                            {
                              id: `e-${Date.now()}`,
                              title: "New Event",
                              desc: "Event overview.",
                              type: "Annual Event",
                              tags: [],
                              image: "/cybersecurity-lab.jpg",
                              hidden: false,
                            },
                          ],
                        },
                      }))
                    }
                  >
                    + Add Event
                  </button>
                </div>
                <div className="adm-list-stack">
                  {cms.newsEvents.eventItems.map((ev, idx) => (
                    <div key={ev.id || idx} className="adm-item-box">
                      <div className="adm-item-bar">
                        <strong>{ev.title}</strong>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === 0}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: { ...prev.newsEvents, eventItems: swapItems(prev.newsEvents.eventItems, idx, -1) },
                              }))
                            }
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            className="adm-icon-btn"
                            disabled={idx === cms.newsEvents.eventItems.length - 1}
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: { ...prev.newsEvents, eventItems: swapItems(prev.newsEvents.eventItems, idx, 1) },
                              }))
                            }
                          >
                            ↓
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  eventItems: prev.newsEvents.eventItems.filter((_, i) => i !== idx),
                                },
                              }))
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label>Event Title</label>
                          <input
                            type="text"
                            value={ev.title}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  eventItems: prev.newsEvents.eventItems.map((x, i) =>
                                    i === idx ? { ...x, title: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                        <div className="adm-field">
                          <label>Event Type</label>
                          <input
                            type="text"
                            value={ev.type}
                            onChange={(e) =>
                              updateCms((prev) => ({
                                ...prev,
                                newsEvents: {
                                  ...prev.newsEvents,
                                  eventItems: prev.newsEvents.eventItems.map((x, i) =>
                                    i === idx ? { ...x, type: e.target.value } : x
                                  ),
                                },
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div className="adm-field">
                        <label>Description</label>
                        <textarea
                          rows="2"
                          value={ev.desc}
                          onChange={(e) =>
                            updateCms((prev) => ({
                              ...prev,
                              newsEvents: {
                                ...prev.newsEvents,
                                eventItems: prev.newsEvents.eventItems.map((x, i) =>
                                  i === idx ? { ...x, desc: e.target.value } : x
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <ImageField
                        label="Event Image"
                        value={ev.image}
                        onChange={(val) =>
                          updateCms((prev) => ({
                            ...prev,
                            newsEvents: {
                              ...prev.newsEvents,
                              eventItems: prev.newsEvents.eventItems.map((x, i) =>
                                i === idx ? { ...x, image: val } : x
                              ),
                            },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= CONTACT US ================= */}
          {activeTab === "contact" && (
            <div className="adm-card">
              <h2>Contact Information</h2>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Email</label>
                  <input
                    type="email"
                    value={cms.contact?.email || ""}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Phone</label>
                  <input
                    type="text"
                    value={cms.contact?.phone || ""}
                    onChange={(e) =>
                      updateCms((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, phone: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="adm-field">
                <label>Campus Address</label>
                <textarea
                  rows="3"
                  value={cms.contact?.address || ""}
                  onChange={(e) =>
                    updateCms((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, address: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          )}

          {/* ================= USERS, PRIVILEGES & ACTIVITY ================= */}
          {activeTab === "users" && isSuperAdmin && (
            <div className="adm-stack">
              <div className="adm-card">
                <h2>Add User &amp; Assign Privileges</h2>
                <form className="adm-stack" onSubmit={addUserAccount}>
                  <div className="adm-grid-3">
                    <div className="adm-field">
                      <label>Name</label>
                      <input
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        placeholder="Faculty / Editor Name"
                      />
                    </div>
                    <div className="adm-field">
                      <label>Email *</label>
                      <input
                        type="email"
                        required
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        placeholder="user@am.amrita.edu"
                      />
                    </div>
                    <div className="adm-field">
                      <label>Password *</label>
                      <input
                        type="password"
                        required
                        value={newUser.password}
                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        placeholder="Strong password"
                      />
                    </div>
                  </div>
                  <div className="adm-field">
                    <label>Role</label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    >
                      <option value="admin">Super Admin (All Privileges)</option>
                      <option value="content_editor">Content Editor (Custom Section Privileges)</option>
                    </select>
                  </div>

                  {newUser.role !== "admin" && (
                    <div className="adm-field">
                      <label>Allowed Sections</label>
                      <div className="adm-priv-grid">
                        {PRIVILEGE_KEYS.map((pk) => {
                          const checked = newUser.privileges.includes(pk.key);
                          return (
                            <label key={pk.key} className="adm-checkbox">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setNewUser((prev) => ({
                                    ...prev,
                                    privileges: checked
                                      ? prev.privileges.filter((k) => k !== pk.key)
                                      : [...prev.privileges, pk.key],
                                  }))
                                }
                              />
                              <span>{pk.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div>
                    <button type="submit" className="adm-btn adm-btn--primary">
                      + Create Account
                    </button>
                  </div>
                </form>

                {users.length > 0 && (
                  <div className="adm-sub-block">
                    <div className="adm-sub-head">
                      <span>Managed Accounts ({users.length})</span>
                    </div>
                    {users.map((u) => (
                      <div key={u.id} className="adm-swap-row">
                        <div>
                          <strong>{u.name}</strong> ({u.email}) —{" "}
                          <span className="adm-tag">{u.role}</span>
                        </div>
                        <div className="adm-item-actions">
                          <button
                            type="button"
                            className="adm-btn adm-btn--soft adm-btn--xs"
                            onClick={() =>
                              saveUsers(
                                users.map((x) =>
                                  x.id === u.id ? { ...x, active: x.active === false ? true : false } : x
                                )
                              )
                            }
                          >
                            {u.active === false ? "Enable" : "Disable"}
                          </button>
                          <button
                            type="button"
                            className="adm-btn adm-btn--danger adm-btn--xs"
                            onClick={() => saveUsers(users.filter((x) => x.id !== u.id))}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="adm-card">
                <h2>Update Built-in Admin Password</h2>
                <div className="adm-img-row">
                  <input
                    type="password"
                    placeholder="Enter new admin password"
                    value={newAdminPass}
                    onChange={(e) => setNewAdminPass(e.target.value)}
                  />
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary"
                    onClick={() => {
                      if (newAdminPass.length < 6) {
                        showToast("Password must be at least 6 characters.");
                        return;
                      }
                      localStorage.setItem("adminPassword", newAdminPass);
                      setNewAdminPass("");
                      showToast("Admin password updated.");
                    }}
                  >
                    Update Password
                  </button>
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Recent Activity Log ({activity.length})</h2>
                  <button
                    type="button"
                    className="adm-btn adm-btn--soft adm-btn--xs"
                    onClick={() => {
                      clearActivityLog();
                      setActivity([]);
                    }}
                  >
                    Clear Log
                  </button>
                </div>
                <div className="adm-list-stack">
                  {activity.slice(0, 15).map((log, i) => (
                    <div key={i} className="adm-swap-row">
                      <span>
                        <strong>{log.user}</strong> · {log.action}
                      </span>
                      <span className="adm-muted">{log.timestamp || ""}</span>
                    </div>
                  ))}
                  {activity.length === 0 && <p className="adm-muted">No recorded activity yet.</p>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
