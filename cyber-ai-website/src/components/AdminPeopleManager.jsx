import { useMemo, useState } from "react";
import { FACULTY_PROFILES } from "../data/peopleData";

const BASE_PUB_CATEGORIES = [
  "Journal Article",
  "Review Article",
  "Conference Paper",
  "Book Chapter",
  "Patents",
];

const SECTION_LABELS = {
  director: "Director",
  core: "Core Faculty",
  adjunct: "PoP & Adjunct",
};

function linesToArray(text) {
  return (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function arrayToLines(arr) {
  return Array.isArray(arr) ? arr.join("\n") : "";
}

function swapList(arr, index, delta) {
  const nextIdx = index + delta;
  if (nextIdx < 0 || nextIdx >= arr.length) return arr;
  const copy = [...arr];
  [copy[index], copy[nextIdx]] = [copy[nextIdx], copy[index]];
  return copy;
}

export default function AdminPeopleManager({ profiles, onChangeProfiles }) {
  const list = Array.isArray(profiles) && profiles.length > 0 ? profiles : FACULTY_PROFILES;

  const [sectionFilter, setSectionFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(() => list[0]?.id || "");
  const [newCategoryInput, setNewCategoryInput] = useState("");
  const [pubFilterCat, setPubFilterCat] = useState("All");
  const [activeSubSection, setActiveSubSection] = useState("profile"); // profile | publications | details

  const filteredList = useMemo(() => {
    const items =
      sectionFilter === "all"
        ? list
        : list.filter((p) => p.category === sectionFilter);
    return [...items].sort((a, b) => {
      if (a.category !== b.category) {
        const order = { director: 0, core: 1, adjunct: 2 };
        return (order[a.category] ?? 9) - (order[b.category] ?? 9);
      }
      return (a.positionRank || 99) - (b.positionRank || 99);
    });
  }, [list, sectionFilter]);

  const selectedPerson =
    list.find((p) => p.id === selectedId) || filteredList[0] || list[0] || null;

  const updatePerson = (personId, updater) => {
    onChangeProfiles(
      list.map((p) => (p.id === personId ? updater(p) : p))
    );
  };

  const handleAddPerson = () => {
    const targetCategory =
      sectionFilter === "adjunct" ? "adjunct" : "core";
    const sameCat = list.filter((p) => p.category === targetCategory);
    const nextRank =
      sameCat.reduce((max, p) => Math.max(max, p.positionRank || 0), 0) + 1;
    const newPerson = {
      id: `fac-${Date.now()}`,
      category: targetCategory,
      positionRank: nextRank,
      name: "New Faculty Member",
      designation: "Assistant Professor",
      department: "Center for Cybersecurity Systems and Networks",
      campus: "Amritapuri",
      school: "Center for Cybersecurity Systems and Networks",
      qualification: "Ph.D.",
      email: "",
      orcid: "",
      scholar: "",
      scopus: "",
      image: "",
      profileUrl: "",
      interests: [],
      bio: [],
      publicationCategories: [...BASE_PUB_CATEGORIES],
      publications: [],
      patents: [],
      grants: [],
      talks: [],
      invitedTalks: [],
      fdps: [],
      awards: [],
      memberships: [],
    };
    onChangeProfiles([...list, newPerson]);
    setSelectedId(newPerson.id);
    setActiveSubSection("profile");
  };

  const handleDeletePerson = (personId) => {
    const remaining = list.filter((p) => p.id !== personId);
    onChangeProfiles(remaining);
    if (selectedId === personId) {
      setSelectedId(remaining[0]?.id || "");
    }
  };

  const handleReorderInSection = (person, delta) => {
    const sameCat = list
      .filter((p) => p.category === person.category)
      .sort((a, b) => (a.positionRank || 99) - (b.positionRank || 99));
    const idx = sameCat.findIndex((p) => p.id === person.id);
    const targetIdx = idx + delta;
    if (idx < 0 || targetIdx < 0 || targetIdx >= sameCat.length) return;
    const reordered = swapList(sameCat, idx, delta).map((p, i) => ({
      ...p,
      positionRank: i + 1,
    }));
    const rankMap = new Map(reordered.map((p) => [p.id, p.positionRank]));
    onChangeProfiles(
      list.map((p) => (rankMap.has(p.id) ? { ...p, positionRank: rankMap.get(p.id) } : p))
    );
  };

  const handlePortraitUpload = (personId, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const img = new Image();
      img.onload = () => {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.85);
        updatePerson(personId, (p) => ({ ...p, image: compressed }));
      };
      img.onerror = () => {
        updatePerson(personId, (p) => ({ ...p, image: reader.result }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  // Derive all publication categories available for the selected person
  const personPubCategories = useMemo(() => {
    if (!selectedPerson) return BASE_PUB_CATEGORIES;
    const set = new Set(BASE_PUB_CATEGORIES);
    (selectedPerson.publicationCategories || []).forEach((c) => {
      if (c && c.trim()) set.add(c.trim());
    });
    (selectedPerson.publications || []).forEach((pub) => {
      if (pub.type && pub.type.trim()) set.add(pub.type.trim());
    });
    return Array.from(set);
  }, [selectedPerson]);

  const handleAddPubCategory = () => {
    if (!selectedPerson) return;
    const trimmed = newCategoryInput.trim();
    if (!trimmed) return;
    if (!personPubCategories.includes(trimmed)) {
      updatePerson(selectedPerson.id, (p) => ({
        ...p,
        publicationCategories: Array.from(
          new Set([...(p.publicationCategories || BASE_PUB_CATEGORIES), trimmed])
        ),
      }));
    }
    setPubFilterCat(trimmed);
    setNewCategoryInput("");
  };

  const handleRemoveCustomCategory = (cat) => {
    if (!selectedPerson || BASE_PUB_CATEGORIES.includes(cat)) return;
    updatePerson(selectedPerson.id, (p) => ({
      ...p,
      publicationCategories: (p.publicationCategories || []).filter((c) => c !== cat),
    }));
    if (pubFilterCat === cat) setPubFilterCat("All");
  };

  const handleAddPublication = () => {
    if (!selectedPerson) return;
    const defaultType =
      pubFilterCat !== "All" ? pubFilterCat : personPubCategories[0] || "Journal Article";
    const newPub = {
      title: "New Research Publication",
      type: defaultType,
      year: new Date().getFullYear(),
      citation: "",
      publisher: "",
      venue: "",
      url: "",
    };
    updatePerson(selectedPerson.id, (p) => ({
      ...p,
      publications: [newPub, ...(p.publications || [])],
    }));
  };

  const visiblePubs = useMemo(() => {
    if (!selectedPerson) return [];
    const pubs = selectedPerson.publications || [];
    return pubs
      .map((pub, origIdx) => ({ pub, origIdx }))
      .filter(({ pub }) => {
        if (pubFilterCat === "All") return true;
        return (pub.type || "Journal Article") === pubFilterCat;
      });
  }, [selectedPerson, pubFilterCat]);

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>People Directory &amp; Full Profile Manager ({list.length})</h2>
          <p className="adm-help" style={{ margin: "4px 0 0" }}>
            Add, edit, reorder, or remove any person across Core Faculty &amp; Adjunct sections,
            and manage custom publication categories and publications per person.
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="adm-btn adm-btn--primary adm-btn--xs"
            onClick={handleAddPerson}
          >
            + Add Person
          </button>
          <button
            type="button"
            className="adm-btn adm-btn--soft adm-btn--xs"
            onClick={() => {
              if (window.confirm("Reset all People profiles to default data?")) {
                onChangeProfiles(FACULTY_PROFILES);
                setSelectedId(FACULTY_PROFILES[0]?.id || "");
              }
            }}
          >
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Section filter bar */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
        {[
          { key: "all", label: `All (${list.length})` },
          {
            key: "core",
            label: `Core Faculty (${list.filter((p) => p.category === "core").length})`,
          },
          {
            key: "adjunct",
            label: `PoP & Adjunct (${list.filter((p) => p.category === "adjunct").length})`,
          },
          {
            key: "director",
            label: `Director (${list.filter((p) => p.category === "director").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`adm-btn adm-btn--xs ${
              sectionFilter === tab.key ? "adm-btn--primary" : "adm-btn--soft"
            }`}
            onClick={() => setSectionFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="adm-split-editor">
        {/* Left List Pane */}
        <div className="adm-list-pane" style={{ maxHeight: "760px", overflowY: "auto" }}>
          <div className="adm-list-stack">
            {filteredList.map((person, idx) => (
              <div
                key={person.id}
                className={`adm-select-row${
                  selectedPerson?.id === person.id ? " is-selected" : ""
                }`}
                onClick={() => {
                  setSelectedId(person.id);
                  setPubFilterCat("All");
                }}
              >
                <span className="adm-order-pill">#{idx + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="adm-select-title">{person.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "#5c738a" }}>
                    {SECTION_LABELS[person.category] || person.category} ·{" "}
                    {(person.publications || []).length} pubs
                  </div>
                </div>
                <div className="adm-item-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="adm-icon-btn"
                    title="Move Up"
                    onClick={() => handleReorderInSection(person, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-icon-btn"
                    title="Move Down"
                    onClick={() => handleReorderInSection(person, 1)}
                  >
                    ↓
                  </button>
                  {person.id !== "director" && (
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--danger"
                      title="Delete Person"
                      onClick={() => {
                        if (window.confirm(`Remove ${person.name} from People?`)) {
                          handleDeletePerson(person.id);
                        }
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Detail Editor Pane */}
        {selectedPerson && (
          <div className="adm-detail-pane">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "16px",
                paddingBottom: "12px",
                borderBottom: "1px solid #dbeaf4",
              }}
            >
              <h3 style={{ margin: 0, color: "#0d2545" }}>{selectedPerson.name}</h3>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {[
                  { key: "profile", label: "Profile & Bio" },
                  {
                    key: "publications",
                    label: `Publications (${(selectedPerson.publications || []).length})`,
                  },
                  { key: "details", label: "Patents, Grants & Awards" },
                ].map((sub) => (
                  <button
                    key={sub.key}
                    type="button"
                    className={`adm-btn adm-btn--xs ${
                      activeSubSection === sub.key ? "adm-btn--primary" : "adm-btn--soft"
                    }`}
                    onClick={() => setActiveSubSection(sub.key)}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SUB-TAB 1: PROFILE & BIO */}
            {activeSubSection === "profile" && (
              <div className="adm-stack">
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={selectedPerson.name || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          name: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>People Section</label>
                    <select
                      value={selectedPerson.category || "core"}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                    >
                      <option value="director">Director</option>
                      <option value="core">Core Faculty Members</option>
                      <option value="adjunct">
                        Professor of Practice &amp; Adjunct Faculty Members
                      </option>
                    </select>
                  </div>
                  <div className="adm-field">
                    <label>Designation / Title</label>
                    <input
                      type="text"
                      value={selectedPerson.designation || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          designation: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Qualification</label>
                    <input
                      type="text"
                      value={selectedPerson.qualification || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          qualification: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Department</label>
                    <input
                      type="text"
                      value={selectedPerson.department || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          department: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Campus / Institution</label>
                    <input
                      type="text"
                      value={selectedPerson.campus || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          campus: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Email</label>
                    <input
                      type="email"
                      value={selectedPerson.email || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          email: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>External Profile URL (e.g. amrita.edu)</label>
                    <input
                      type="url"
                      placeholder="https://www.amrita.edu/faculty/..."
                      value={selectedPerson.profileUrl || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          profileUrl: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>

                {/* Portrait URL + Upload */}
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Portrait Image URL / Path</label>
                    <input
                      type="text"
                      placeholder="/faculty/name.jpg"
                      value={selectedPerson.image || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          image: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Upload New Portrait Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handlePortraitUpload(selectedPerson.id, e.target.files?.[0])
                      }
                    />
                  </div>
                </div>

                {selectedPerson.image && (
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <img
                      src={selectedPerson.image}
                      alt={selectedPerson.name}
                      style={{
                        width: "68px",
                        height: "68px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid #cbe4f2",
                      }}
                    />
                    <button
                      type="button"
                      className="adm-btn adm-btn--danger adm-btn--xs"
                      onClick={() =>
                        updatePerson(selectedPerson.id, (p) => ({ ...p, image: "" }))
                      }
                    >
                      Remove Photo
                    </button>
                  </div>
                )}

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>ORCID URL</label>
                    <input
                      type="url"
                      value={selectedPerson.orcid || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          orcid: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Google Scholar URL</label>
                    <input
                      type="url"
                      value={selectedPerson.scholar || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          scholar: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Scopus URL</label>
                    <input
                      type="url"
                      value={selectedPerson.scopus || ""}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          scopus: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Research Interests (comma-separated)</label>
                    <input
                      type="text"
                      value={(selectedPerson.interests || []).join(", ")}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          interests: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <label>Biography Paragraphs (one paragraph per line — enables "View Profile →")</label>
                  <textarea
                    rows={6}
                    value={arrayToLines(selectedPerson.bio)}
                    onChange={(e) =>
                      updatePerson(selectedPerson.id, (p) => ({
                        ...p,
                        bio: linesToArray(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>
            )}

            {/* SUB-TAB 2: PER-PERSON PUBLICATION CATEGORIES & PUBLICATIONS */}
            {activeSubSection === "publications" && (
              <div className="adm-stack">
                {/* Custom Publication Categories Manager */}
                <div className="adm-sub-block">
                  <div className="adm-sub-head">
                    <span>Publication Categories for {selectedPerson.name}</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    {personPubCategories.map((cat) => {
                      const isCustom = !BASE_PUB_CATEGORIES.includes(cat);
                      const count = (selectedPerson.publications || []).filter(
                        (pub) => (pub.type || "Journal Article") === cat
                      ).length;
                      return (
                        <span
                          key={cat}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "5px 12px",
                            borderRadius: "999px",
                            background: pubFilterCat === cat ? "#0d7387" : "#eef7fc",
                            color: pubFilterCat === cat ? "#ffffff" : "#0d2545",
                            border: "1px solid #c5e2f2",
                            fontSize: "0.82rem",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                          onClick={() =>
                            setPubFilterCat(pubFilterCat === cat ? "All" : cat)
                          }
                        >
                          {cat} ({count})
                          {isCustom && (
                            <button
                              type="button"
                              title={`Remove custom category "${cat}"`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveCustomCategory(cat);
                              }}
                              style={{
                                border: "none",
                                background: "transparent",
                                color: "inherit",
                                cursor: "pointer",
                                fontWeight: 800,
                                padding: "0 2px",
                              }}
                            >
                              ✕
                            </button>
                          )}
                        </span>
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <input
                      type="text"
                      placeholder="Add new publication category (e.g. Workshop, Whitepaper, Poster)..."
                      value={newCategoryInput}
                      onChange={(e) => setNewCategoryInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddPubCategory();
                        }
                      }}
                      style={{ flex: 1, minWidth: "220px" }}
                    />
                    <button
                      type="button"
                      className="adm-btn adm-btn--primary adm-btn--xs"
                      onClick={handleAddPubCategory}
                    >
                      + Add Category
                    </button>
                  </div>
                </div>

                {/* Publications List & Filter */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <label style={{ fontSize: "0.85rem", fontWeight: 700 }}>
                      Filter Category:
                    </label>
                    <select
                      value={pubFilterCat}
                      onChange={(e) => setPubFilterCat(e.target.value)}
                    >
                      <option value="All">
                        All Categories ({(selectedPerson.publications || []).length})
                      </option>
                      {personPubCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    className="adm-btn adm-btn--primary adm-btn--xs"
                    onClick={handleAddPublication}
                  >
                    + Add Publication
                  </button>
                </div>

                {visiblePubs.length === 0 ? (
                  <p className="adm-help">
                    No publications in this category yet. Click <strong>+ Add Publication</strong> to add one.
                  </p>
                ) : (
                  <div
                    className="adm-stack"
                    style={{ maxHeight: "560px", overflowY: "auto", paddingRight: "4px" }}
                  >
                    {visiblePubs.map(({ pub, origIdx }) => (
                      <div
                        key={origIdx}
                        className="adm-sub-block"
                        style={{ background: "#f9fcff" }}
                      >
                        <div className="adm-sub-head">
                          <span>Publication #{origIdx + 1}</span>
                          <div style={{ display: "flex", gap: "4px" }}>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              disabled={origIdx === 0}
                              onClick={() =>
                                updatePerson(selectedPerson.id, (p) => ({
                                  ...p,
                                  publications: swapList(p.publications || [], origIdx, -1),
                                }))
                              }
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="adm-icon-btn"
                              disabled={origIdx === (selectedPerson.publications || []).length - 1}
                              onClick={() =>
                                updatePerson(selectedPerson.id, (p) => ({
                                  ...p,
                                  publications: swapList(p.publications || [], origIdx, 1),
                                }))
                              }
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              className="adm-btn adm-btn--danger adm-btn--xs"
                              onClick={() =>
                                updatePerson(selectedPerson.id, (p) => ({
                                  ...p,
                                  publications: (p.publications || []).filter(
                                    (_, i) => i !== origIdx
                                  ),
                                }))
                              }
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        <div className="adm-grid-2">
                          <div className="adm-field">
                            <label>Category</label>
                            <select
                              value={pub.type || "Journal Article"}
                              onChange={(e) =>
                                updatePerson(selectedPerson.id, (p) => ({
                                  ...p,
                                  publications: (p.publications || []).map((item, i) =>
                                    i === origIdx ? { ...item, type: e.target.value } : item
                                  ),
                                }))
                              }
                            >
                              {personPubCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="adm-field">
                            <label>Year</label>
                            <input
                              type="number"
                              value={pub.year || ""}
                              placeholder="2026"
                              onChange={(e) =>
                                updatePerson(selectedPerson.id, (p) => ({
                                  ...p,
                                  publications: (p.publications || []).map((item, i) =>
                                    i === origIdx
                                      ? {
                                          ...item,
                                          year: e.target.value ? Number(e.target.value) : "",
                                        }
                                      : item
                                  ),
                                }))
                              }
                            />
                          </div>
                        </div>

                        <div className="adm-field">
                          <label>Title</label>
                          <input
                            type="text"
                            value={pub.title || ""}
                            onChange={(e) =>
                              updatePerson(selectedPerson.id, (p) => ({
                                ...p,
                                publications: (p.publications || []).map((item, i) =>
                                  i === origIdx ? { ...item, title: e.target.value } : item
                                ),
                              }))
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <label>Citation / Venue</label>
                          <textarea
                            rows={2}
                            value={pub.citation || pub.venue || ""}
                            onChange={(e) =>
                              updatePerson(selectedPerson.id, (p) => ({
                                ...p,
                                publications: (p.publications || []).map((item, i) =>
                                  i === origIdx
                                    ? { ...item, citation: e.target.value, venue: e.target.value }
                                    : item
                                ),
                              }))
                            }
                          />
                        </div>

                        <div className="adm-field">
                          <label>DOI / Paper URL</label>
                          <input
                            type="url"
                            placeholder="https://doi.org/..."
                            value={pub.url || ""}
                            onChange={(e) =>
                              updatePerson(selectedPerson.id, (p) => ({
                                ...p,
                                publications: (p.publications || []).map((item, i) =>
                                  i === origIdx ? { ...item, url: e.target.value } : item
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SUB-TAB 3: PATENTS, GRANTS, TALKS, FDPS, AWARDS & MEMBERSHIPS */}
            {activeSubSection === "details" && (
              <div className="adm-stack">
                <div className="adm-field">
                  <label>Patents (one per line)</label>
                  <textarea
                    rows={4}
                    value={arrayToLines(selectedPerson.patents)}
                    onChange={(e) =>
                      updatePerson(selectedPerson.id, (p) => ({
                        ...p,
                        patents: linesToArray(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Research Grants (one per line)</label>
                  <textarea
                    rows={3}
                    value={arrayToLines(selectedPerson.grants)}
                    onChange={(e) =>
                      updatePerson(selectedPerson.id, (p) => ({
                        ...p,
                        grants: linesToArray(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>Talks &amp; Invited Lectures (one per line)</label>
                  <textarea
                    rows={3}
                    value={arrayToLines([
                      ...(selectedPerson.talks || []),
                      ...(selectedPerson.invitedTalks || []),
                    ])}
                    onChange={(e) =>
                      updatePerson(selectedPerson.id, (p) => ({
                        ...p,
                        talks: linesToArray(e.target.value),
                        invitedTalks: [],
                      }))
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>FDPs &amp; Workshops (one per line)</label>
                  <textarea
                    rows={3}
                    value={arrayToLines(selectedPerson.fdps)}
                    onChange={(e) =>
                      updatePerson(selectedPerson.id, (p) => ({
                        ...p,
                        fdps: linesToArray(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label>Awards &amp; Recognition (one per line)</label>
                    <textarea
                      rows={4}
                      value={arrayToLines(selectedPerson.awards)}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          awards: linesToArray(e.target.value),
                        }))
                      }
                    />
                  </div>
                  <div className="adm-field">
                    <label>Professional Memberships (one per line)</label>
                    <textarea
                      rows={4}
                      value={arrayToLines(selectedPerson.memberships)}
                      onChange={(e) =>
                        updatePerson(selectedPerson.id, (p) => ({
                          ...p,
                          memberships: linesToArray(e.target.value),
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

