import { useState, useEffect } from "react";
import { saveMediaFile, resolveMediaUrl, deleteMediaFile } from "../utils/mediaStore";

function swapItems(arr, a, b) {
  if (a < 0 || b < 0 || a >= arr.length || b >= arr.length) return arr;
  const copy = [...arr];
  [copy[a], copy[b]] = [copy[b], copy[a]];
  return copy;
}

function Thumb({ src, alt }) {
  const [url, setUrl] = useState(() => (src && !src.startsWith("idb://") ? src : ""));

  useEffect(() => {
    let active = true;
    if (!src) {
      setUrl("");
      return;
    }
    if (!src.startsWith("idb://")) {
      setUrl(src);
      return;
    }
    resolveMediaUrl(src).then((resolved) => {
      if (active) setUrl(resolved || "");
    });
    return () => {
      active = false;
    };
  }, [src]);

  if (!url) {
    return (
      <div
        style={{
          width: "110px",
          height: "62px",
          borderRadius: "6px",
          border: "1px dashed #cbd5e1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.72rem",
          color: "#64748b",
          background: "#ffffff",
          flexShrink: 0,
        }}
      >
        No Image
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt || "Preview"}
      style={{
        width: "110px",
        height: "62px",
        objectFit: "cover",
        borderRadius: "6px",
        border: "1px solid #cbd5e1",
        flexShrink: 0,
      }}
    />
  );
}

function ImageControl({ label, src, onChangeUrl, onUpload, onRemove }) {
  return (
    <div className="ia-field">
      <span>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
        <Thumb src={src} alt={label} />
        <div style={{ flex: 1, minWidth: "200px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <input
            type="text"
            className="ia-cms-input"
            placeholder="Image URL (e.g. /cybersecurity-lab.jpg or https://...)"
            value={src?.startsWith("idb://") ? "Uploaded custom image (stored in browser)" : src || ""}
            readOnly={src?.startsWith("idb://")}
            onChange={(e) => onChangeUrl(e.target.value)}
          />
          <div className="ia-cms-actions">
            <label className="ia-upload-btn" style={{ margin: 0 }}>
              {src ? "Change Image" : "Upload Image"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUpload(file);
                  e.target.value = "";
                }}
              />
            </label>
            {src && (
              <button type="button" className="ia-btn-danger" onClick={onRemove}>
                Remove Image
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePageEditor({
  homePage,
  onChangeHome,
  onSaveHome,
  onResetHome,
  showToast,
}) {
  const [newResearch, setNewResearch] = useState("");

  if (!homePage) return null;

  const vis = homePage.visibility || {};

  const toggleVis = (key) => {
    const next = {
      ...homePage,
      visibility: { ...vis, [key]: vis[key] === false },
    };
    onSaveHome(next, `Home section "${key}" ${vis[key] === false ? "shown" : "hidden"}`);
  };

  const deleteBuiltInSection = (key, label) => {
    if (!window.confirm(`Delete "${label}" section from the Home page? (You can restore it anytime with Reset to Default)`)) {
      return;
    }
    const next = {
      ...homePage,
      visibility: { ...vis, [key]: false },
      deletedSections: { ...(homePage.deletedSections || {}), [key]: true },
    };
    if (key === "features") next.featureRows = [];
    if (key === "academics") next.academicsOverview = [];
    if (key === "research") next.researchAreas = [];
    if (key === "inside") next.insideCards = [];
    onSaveHome(next, `Deleted "${label}" section from Home page`);
  };

  const isDeleted = (key) => !!homePage.deletedSections?.[key];

  const uploadAndPatch = async (file, prevSrc, buildNext, toastMsg) => {
    try {
      const idbKey = await saveMediaFile(file);
      if (prevSrc?.startsWith("idb://")) deleteMediaFile(prevSrc);
      onSaveHome(buildNext(idbKey), toastMsg);
    } catch {
      showToast("Could not store image in browser storage.", "error");
    }
  };

  return (
    <div className="ia-form">
      {/* Toolbar */}
      <div className="ia-cms-toolbar">
        <div>
          <h2 className="ia-cms-toolbar-title">Home Page Full Editor</h2>
          <p className="ia-cms-toolbar-sub">
            Edit, add, delete, swap, hide/show, and upload or change images across every section of the Home page.
          </p>
        </div>
        <div className="ia-cms-actions">
          <a
            href="/"
            className="ia-btn-secondary"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}
          >
            View Home ↗
          </a>
          <button
            type="button"
            className="ia-btn-secondary"
            onClick={() => {
              if (window.confirm("Reset Home Page to default content?")) onResetHome();
            }}
          >
            Reset to Default
          </button>
          <button
            type="button"
            className="ia-btn-primary"
            onClick={() => onSaveHome(homePage, "Home page changes saved!")}
          >
            Save All Home Changes
          </button>
        </div>
      </div>

      {/* 1. HERO BANNER */}
      {!isDeleted("hero") && (
      <div className="ia-cms-section" style={vis.hero === false ? { opacity: 0.6 } : undefined}>
        <div className="ia-cms-section-head">
          <h3>
            1. Hero Banner {vis.hero === false && <span style={{ color: "#b91c1c", fontSize: "0.75rem" }}>(HIDDEN)</span>}
          </h3>
          <div className="ia-cms-actions">
            <button type="button" className="ia-btn-secondary" onClick={() => toggleVis("hero")}>
              {vis.hero === false ? "Show Section" : "Hide Section"}
            </button>
            <button
              type="button"
              className="ia-btn-danger"
              onClick={() => deleteBuiltInSection("hero", "Hero Banner")}
            >
              Delete Section
            </button>
          </div>
        </div>

        <ImageControl
          label="Hero Background Image (Upload / Change / URL / Remove)"
          src={homePage.hero?.image || ""}
          onChangeUrl={(val) => onChangeHome({ ...homePage, hero: { ...homePage.hero, image: val } })}
          onUpload={(file) =>
            uploadAndPatch(
              file,
              homePage.hero?.image,
              (idbKey) => ({ ...homePage, hero: { ...homePage.hero, image: idbKey } }),
              `Home Hero image "${file.name}" uploaded!`
            )
          }
          onRemove={() => {
            if (homePage.hero?.image?.startsWith("idb://")) deleteMediaFile(homePage.hero.image);
            onSaveHome({ ...homePage, hero: { ...homePage.hero, image: "" } }, "Home Hero image removed");
          }}
        />

        <label className="ia-field">
          <span>Hero Eyebrow</span>
          <input
            type="text"
            value={homePage.hero?.eyebrow || ""}
            onChange={(e) => onChangeHome({ ...homePage, hero: { ...homePage.hero, eyebrow: e.target.value } })}
          />
        </label>

        <label className="ia-field">
          <span>Hero Headline</span>
          <input
            type="text"
            value={homePage.hero?.title || ""}
            onChange={(e) => onChangeHome({ ...homePage, hero: { ...homePage.hero, title: e.target.value } })}
          />
        </label>

        <label className="ia-field">
          <span>Hero Description</span>
          <textarea
            rows={3}
            value={homePage.hero?.description || ""}
            onChange={(e) => onChangeHome({ ...homePage, hero: { ...homePage.hero, description: e.target.value } })}
          />
        </label>
      </div>
      )}

      {/* 2. FEATURE SPOTLIGHT ROWS (Welcome / Online MCA / Custom) */}
      {!isDeleted("features") && (
      <div className="ia-cms-section" style={vis.features === false ? { opacity: 0.6 } : undefined}>
        <div className="ia-cms-section-head">
          <h3>
            2. Feature Spotlight Rows (Add / Edit / Swap / Hide / Delete / Change Image){" "}
            {vis.features === false && <span style={{ color: "#b91c1c", fontSize: "0.75rem" }}>(HIDDEN)</span>}
          </h3>
          <div className="ia-cms-actions">
            <button type="button" className="ia-btn-secondary" onClick={() => toggleVis("features")}>
              {vis.features === false ? "Show Section" : "Hide Section"}
            </button>
            <button
              type="button"
              className="ia-btn-danger"
              onClick={() => deleteBuiltInSection("features", "Feature Spotlight Rows")}
            >
              Delete Section
            </button>
          </div>
        </div>

        {(homePage.featureRows || []).map((row, idx) => {
          const rows = homePage.featureRows;
          const updateRow = (patch) => {
            const next = [...rows];
            next[idx] = { ...row, ...patch };
            onChangeHome({ ...homePage, featureRows: next });
          };
          return (
            <div
              key={row.id || idx}
              className="ia-cms-band"
              style={row.hidden ? { opacity: 0.58, borderStyle: "dashed" } : undefined}
            >
              <div className="ia-cms-band-head">
                <strong>
                  Row #{idx + 1}: {row.title || "Untitled"} {row.hidden ? "(Hidden)" : ""}
                </strong>
                <div className="ia-cms-actions">
                  <button type="button" className="ia-btn-swap" onClick={() => updateRow({ reverse: !row.reverse })}>
                    ⇄ Image {row.reverse ? "Right" : "Left"}
                  </button>
                  <button type="button" className="ia-btn-secondary" onClick={() => updateRow({ hidden: !row.hidden })}>
                    {row.hidden ? "Show" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className="ia-btn-swap"
                    disabled={idx === 0}
                    onClick={() => onChangeHome({ ...homePage, featureRows: swapItems(rows, idx, idx - 1) })}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="ia-btn-swap"
                    disabled={idx === rows.length - 1}
                    onClick={() => onChangeHome({ ...homePage, featureRows: swapItems(rows, idx, idx + 1) })}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="ia-btn-danger"
                    onClick={() => {
                      if (row.image?.startsWith("idb://")) deleteMediaFile(row.image);
                      onChangeHome({ ...homePage, featureRows: rows.filter((_, i) => i !== idx) });
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <ImageControl
                label="Row Photo (Upload / Change / URL / Remove)"
                src={row.image || ""}
                onChangeUrl={(val) => updateRow({ image: val })}
                onUpload={(file) =>
                  uploadAndPatch(
                    file,
                    row.image,
                    (idbKey) => {
                      const next = [...rows];
                      next[idx] = { ...row, image: idbKey };
                      return { ...homePage, featureRows: next };
                    },
                    `Feature row #${idx + 1} image "${file.name}" uploaded!`
                  )
                }
                onRemove={() => {
                  if (row.image?.startsWith("idb://")) deleteMediaFile(row.image);
                  const next = [...rows];
                  next[idx] = { ...row, image: "" };
                  onSaveHome({ ...homePage, featureRows: next }, "Feature row image removed");
                }}
              />

              <div className="ia-cms-row-2">
                <label className="ia-cms-mini-label">
                  <span>Eyebrow</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    value={row.eyebrow || ""}
                    onChange={(e) => updateRow({ eyebrow: e.target.value })}
                  />
                </label>
                <label className="ia-cms-mini-label">
                  <span>Heading</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    value={row.title || ""}
                    onChange={(e) => updateRow({ title: e.target.value })}
                  />
                </label>
              </div>

              <label className="ia-cms-mini-label">
                <span>Description</span>
                <textarea
                  rows={3}
                  className="ia-cms-textarea"
                  value={row.text || ""}
                  onChange={(e) => updateRow({ text: e.target.value })}
                />
              </label>

              <div className="ia-cms-row-2">
                <label className="ia-cms-mini-label">
                  <span>Button Label (optional)</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    placeholder="e.g. Explore Online MCA →"
                    value={row.linkLabel || ""}
                    onChange={(e) => updateRow({ linkLabel: e.target.value })}
                  />
                </label>
                <label className="ia-cms-mini-label">
                  <span>Button URL (optional)</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    placeholder="e.g. /academics/online-mca"
                    value={row.linkUrl || ""}
                    onChange={(e) => updateRow({ linkUrl: e.target.value })}
                  />
                </label>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          className="ia-btn-secondary"
          onClick={() =>
            onChangeHome({
              ...homePage,
              featureRows: [
                ...(homePage.featureRows || []),
                {
                  id: `hf-${Date.now()}`,
                  eyebrow: "Spotlight",
                  title: "New Spotlight Row",
                  text: "Enter description here.",
                  image: "/campus-life.jpg",
                  reverse: (homePage.featureRows?.length || 0) % 2 === 1,
                  linkLabel: "",
                  linkUrl: "",
                  hidden: false,
                },
              ],
            })
          }
        >
          + Add Feature Spotlight Row
        </button>
      </div>
      )}

      {/* 3. ACADEMICS OVERVIEW CARDS */}
      {!isDeleted("academics") && (
      <div className="ia-cms-section" style={vis.academics === false ? { opacity: 0.6 } : undefined}>
        <div className="ia-cms-section-head">
          <h3>
            3. Academics Overview Cards {vis.academics === false && <span style={{ color: "#b91c1c", fontSize: "0.75rem" }}>(HIDDEN)</span>}
          </h3>
          <div className="ia-cms-actions">
            <button type="button" className="ia-btn-secondary" onClick={() => toggleVis("academics")}>
              {vis.academics === false ? "Show Section" : "Hide Section"}
            </button>
            <button
              type="button"
              className="ia-btn-danger"
              onClick={() => deleteBuiltInSection("academics", "Academics Overview Cards")}
            >
              Delete Section
            </button>
          </div>
        </div>

        <label className="ia-field">
          <span>Section Heading</span>
          <input
            type="text"
            value={homePage.academicsHeading || ""}
            onChange={(e) => onChangeHome({ ...homePage, academicsHeading: e.target.value })}
          />
        </label>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "12px" }}>
          {(homePage.academicsOverview || []).map((card, idx) => {
            const list = homePage.academicsOverview;
            const updateCard = (patch) => {
              const next = [...list];
              next[idx] = { ...card, ...patch };
              onChangeHome({ ...homePage, academicsOverview: next });
            };
            return (
              <div
                key={card.id || idx}
                className="ia-cms-band"
                style={card.hidden ? { opacity: 0.58, borderStyle: "dashed" } : undefined}
              >
                <div className="ia-cms-band-head">
                  <strong>
                    Slide #{idx + 1}: {card.label || "Untitled"} {card.hidden ? "(Hidden)" : ""}
                  </strong>
                  <div className="ia-cms-actions">
                    <button type="button" className="ia-btn-secondary" onClick={() => updateCard({ hidden: !card.hidden })}>
                      {card.hidden ? "Show" : "Hide"}
                    </button>
                    <button
                      type="button"
                      className="ia-btn-swap"
                      disabled={idx === 0}
                      onClick={() => onChangeHome({ ...homePage, academicsOverview: swapItems(list, idx, idx - 1) })}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="ia-btn-swap"
                      disabled={idx === list.length - 1}
                      onClick={() => onChangeHome({ ...homePage, academicsOverview: swapItems(list, idx, idx + 1) })}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="ia-btn-danger"
                      onClick={() => {
                        if (card.image?.startsWith("idb://")) deleteMediaFile(card.image);
                        onChangeHome({ ...homePage, academicsOverview: list.filter((_, i) => i !== idx) });
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <ImageControl
                  label="Slide Photo (Upload / Change / URL / Remove)"
                  src={card.image || ""}
                  onChangeUrl={(val) => updateCard({ image: val })}
                  onUpload={(file) =>
                    uploadAndPatch(
                      file,
                      card.image,
                      (idbKey) => {
                        const next = [...list];
                        next[idx] = { ...card, image: idbKey };
                        return { ...homePage, academicsOverview: next };
                      },
                      `Academics slide #${idx + 1} image "${file.name}" uploaded!`
                    )
                  }
                  onRemove={() => {
                    if (card.image?.startsWith("idb://")) deleteMediaFile(card.image);
                    const next = [...list];
                    next[idx] = { ...card, image: "" };
                    onSaveHome({ ...homePage, academicsOverview: next }, "Academics slide image removed");
                  }}
                />

                <div className="ia-cms-row-2">
                  <label className="ia-cms-mini-label">
                    <span>Programme Title</span>
                    <input
                      type="text"
                      className="ia-cms-input"
                      placeholder="Programme Title"
                      value={card.label || ""}
                      onChange={(e) => updateCard({ label: e.target.value })}
                    />
                  </label>
                  <label className="ia-cms-mini-label">
                    <span>Route / URL</span>
                    <input
                      type="text"
                      className="ia-cms-input"
                      placeholder="e.g. /academics"
                      value={card.path || ""}
                      onChange={(e) => updateCard({ path: e.target.value })}
                    />
                  </label>
                </div>

                <label className="ia-cms-mini-label">
                  <span>Slide Description</span>
                  <textarea
                    rows={2}
                    className="ia-cms-textarea"
                    placeholder="Programme description..."
                    value={card.desc || ""}
                    onChange={(e) => updateCard({ desc: e.target.value })}
                  />
                </label>

                <label className="ia-cms-mini-label">
                  <span>Button Label</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    placeholder="e.g. Explore Undergraduate →"
                    value={card.linkLabel || ""}
                    onChange={(e) => updateCard({ linkLabel: e.target.value })}
                  />
                </label>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="ia-btn-secondary"
          onClick={() =>
            onChangeHome({
              ...homePage,
              academicsOverview: [
                ...(homePage.academicsOverview || []),
                {
                  id: `ha-${Date.now()}`,
                  label: "New Programme",
                  desc: "Enter programme overview here.",
                  image: "/campus-life.jpg",
                  linkLabel: "Explore Programme →",
                  path: "/academics",
                  hidden: false,
                },
              ],
            })
          }
        >
          + Add Academics Slide
        </button>
      </div>
      )}

      {/* 4. RESEARCH FOCUS AREAS */}
      {!isDeleted("research") && (
      <div className="ia-cms-section" style={vis.research === false ? { opacity: 0.6 } : undefined}>
        <div className="ia-cms-section-head">
          <h3>
            4. Research Focus Areas {vis.research === false && <span style={{ color: "#b91c1c", fontSize: "0.75rem" }}>(HIDDEN)</span>}
          </h3>
          <div className="ia-cms-actions">
            <button type="button" className="ia-btn-secondary" onClick={() => toggleVis("research")}>
              {vis.research === false ? "Show Section" : "Hide Section"}
            </button>
            <button
              type="button"
              className="ia-btn-danger"
              onClick={() => deleteBuiltInSection("research", "Research Focus Areas")}
            >
              Delete Section
            </button>
          </div>
        </div>

        <label className="ia-field">
          <span>Section Heading</span>
          <input
            type="text"
            value={homePage.researchHeading || ""}
            onChange={(e) => onChangeHome({ ...homePage, researchHeading: e.target.value })}
          />
        </label>

        <div className="ia-list" style={{ marginBottom: "10px" }}>
          {(homePage.researchAreas || []).map((area, idx) => {
            const list = homePage.researchAreas;
            const updateArea = (patch) => {
              const next = [...list];
              next[idx] = { ...area, ...patch };
              onChangeHome({ ...homePage, researchAreas: next });
            };
            return (
              <div key={area.id || idx} className="ia-list-row" style={{ opacity: area.hidden ? 0.55 : 1 }}>
                <input
                  type="text"
                  className="ia-cms-input"
                  style={{ flex: 1 }}
                  value={area.name || ""}
                  onChange={(e) => updateArea({ name: e.target.value })}
                />
                <button type="button" className="ia-btn-secondary" onClick={() => updateArea({ hidden: !area.hidden })}>
                  {area.hidden ? "Show" : "Hide"}
                </button>
                <button
                  type="button"
                  className="ia-btn-swap"
                  disabled={idx === 0}
                  onClick={() => onChangeHome({ ...homePage, researchAreas: swapItems(list, idx, idx - 1) })}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="ia-btn-swap"
                  disabled={idx === list.length - 1}
                  onClick={() => onChangeHome({ ...homePage, researchAreas: swapItems(list, idx, idx + 1) })}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="ia-btn-danger"
                  onClick={() =>
                    onChangeHome({ ...homePage, researchAreas: list.filter((_, i) => i !== idx) })
                  }
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
        <div className="ia-inline-form" style={{ marginBottom: 0 }}>
          <input
            type="text"
            placeholder="New research focus area..."
            value={newResearch}
            onChange={(e) => setNewResearch(e.target.value)}
          />
          <button
            type="button"
            className="ia-btn-secondary"
            onClick={() => {
              if (!newResearch.trim()) return;
              onChangeHome({
                ...homePage,
                researchAreas: [
                  ...(homePage.researchAreas || []),
                  { id: `hr-${Date.now()}`, name: newResearch.trim(), hidden: false },
                ],
              });
              setNewResearch("");
            }}
          >
            + Add Area
          </button>
        </div>
      </div>
      )}

      {/* 5. INSIDE THE CENTER CARDS */}
      {!isDeleted("inside") && (
      <div className="ia-cms-section" style={vis.inside === false ? { opacity: 0.6 } : undefined}>
        <div className="ia-cms-section-head">
          <h3>
            5. Inside the Center Cards {vis.inside === false && <span style={{ color: "#b91c1c", fontSize: "0.75rem" }}>(HIDDEN)</span>}
          </h3>
          <div className="ia-cms-actions">
            <button type="button" className="ia-btn-secondary" onClick={() => toggleVis("inside")}>
              {vis.inside === false ? "Show Section" : "Hide Section"}
            </button>
            <button
              type="button"
              className="ia-btn-danger"
              onClick={() => deleteBuiltInSection("inside", "Inside the Center Cards")}
            >
              Delete Section
            </button>
          </div>
        </div>

        <label className="ia-field">
          <span>Section Heading</span>
          <input
            type="text"
            value={homePage.insideHeading || ""}
            onChange={(e) => onChangeHome({ ...homePage, insideHeading: e.target.value })}
          />
        </label>

        <div className="ia-cms-cards-grid">
          {(homePage.insideCards || []).map((card, idx) => {
            const list = homePage.insideCards;
            const updateCard = (patch) => {
              const next = [...list];
              next[idx] = { ...card, ...patch };
              onChangeHome({ ...homePage, insideCards: next });
            };
            return (
              <div
                key={card.id || idx}
                className="ia-cms-card"
                style={card.hidden ? { opacity: 0.58, borderStyle: "dashed" } : undefined}
              >
                <div className="ia-cms-card-head">
                  <span className="ia-cms-card-num">
                    Card #{idx + 1} {card.hidden ? "(Hidden)" : ""}
                  </span>
                  <div className="ia-cms-actions">
                    <button type="button" className="ia-btn-secondary" onClick={() => updateCard({ hidden: !card.hidden })}>
                      {card.hidden ? "Show" : "Hide"}
                    </button>
                    <button
                      type="button"
                      className="ia-btn-swap"
                      disabled={idx === 0}
                      onClick={() => onChangeHome({ ...homePage, insideCards: swapItems(list, idx, idx - 1) })}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="ia-btn-swap"
                      disabled={idx === list.length - 1}
                      onClick={() => onChangeHome({ ...homePage, insideCards: swapItems(list, idx, idx + 1) })}
                    >
                      →
                    </button>
                    <button
                      type="button"
                      className="ia-btn-danger"
                      onClick={() => {
                        if (card.image?.startsWith("idb://")) deleteMediaFile(card.image);
                        onChangeHome({ ...homePage, insideCards: list.filter((_, i) => i !== idx) });
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <ImageControl
                  label="Card Image (optional — Upload / Change / Remove)"
                  src={card.image || ""}
                  onChangeUrl={(val) => updateCard({ image: val })}
                  onUpload={(file) =>
                    uploadAndPatch(
                      file,
                      card.image,
                      (idbKey) => {
                        const next = [...list];
                        next[idx] = { ...card, image: idbKey };
                        return { ...homePage, insideCards: next };
                      },
                      `Inside-the-Center card #${idx + 1} image "${file.name}" uploaded!`
                    )
                  }
                  onRemove={() => {
                    if (card.image?.startsWith("idb://")) deleteMediaFile(card.image);
                    const next = [...list];
                    next[idx] = { ...card, image: "" };
                    onSaveHome({ ...homePage, insideCards: next }, "Card image removed");
                  }}
                />
                <label className="ia-cms-mini-label">
                  <span>Title</span>
                  <input
                    type="text"
                    className="ia-cms-input"
                    value={card.title || ""}
                    onChange={(e) => updateCard({ title: e.target.value })}
                  />
                </label>
                <label className="ia-cms-mini-label">
                  <span>Description</span>
                  <textarea
                    rows={3}
                    className="ia-cms-textarea"
                    value={card.desc || ""}
                    onChange={(e) => updateCard({ desc: e.target.value })}
                  />
                </label>
                <div className="ia-cms-row-2">
                  <label className="ia-cms-mini-label">
                    <span>Link Label</span>
                    <input
                      type="text"
                      className="ia-cms-input"
                      value={card.linkLabel || ""}
                      onChange={(e) => updateCard({ linkLabel: e.target.value })}
                    />
                  </label>
                  <label className="ia-cms-mini-label">
                    <span>Link URL</span>
                    <input
                      type="text"
                      className="ia-cms-input"
                      value={card.link || ""}
                      onChange={(e) => updateCard({ link: e.target.value })}
                    />
                  </label>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="ia-btn-secondary"
          style={{ marginTop: "10px" }}
          onClick={() =>
            onChangeHome({
              ...homePage,
              insideCards: [
                ...(homePage.insideCards || []),
                {
                  id: `hi-${Date.now()}`,
                  title: "New Highlight",
                  desc: "Enter highlight details.",
                  linkLabel: "Learn More →",
                  link: "/about",
                  hidden: false,
                },
              ],
            })
          }
        >
          + Add Inside-the-Center Card
        </button>
      </div>
      )}

      {/* 6. CUSTOM HOME SECTIONS */}
      <div className="ia-cms-section">
        <div className="ia-cms-section-head">
          <h3>6. Custom Home Sections (Add / Edit / Swap / Hide / Delete / Image)</h3>
        </div>

        {(homePage.customSections || []).map((sec, idx) => {
          const list = homePage.customSections;
          const updateSec = (patch) => {
            const next = [...list];
            next[idx] = { ...sec, ...patch };
            onChangeHome({ ...homePage, customSections: next });
          };
          return (
            <div
              key={sec.id || idx}
              className="ia-cms-band"
              style={sec.hidden ? { opacity: 0.58, borderStyle: "dashed" } : undefined}
            >
              <div className="ia-cms-band-head">
                <input
                  type="text"
                  className="ia-cms-band-title-input"
                  placeholder="Section Heading"
                  value={sec.title || ""}
                  onChange={(e) => updateSec({ title: e.target.value })}
                />
                <div className="ia-cms-actions">
                  <button type="button" className="ia-btn-secondary" onClick={() => updateSec({ hidden: !sec.hidden })}>
                    {sec.hidden ? "Show" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className="ia-btn-swap"
                    disabled={idx === 0}
                    onClick={() => onChangeHome({ ...homePage, customSections: swapItems(list, idx, idx - 1) })}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="ia-btn-swap"
                    disabled={idx === list.length - 1}
                    onClick={() => onChangeHome({ ...homePage, customSections: swapItems(list, idx, idx + 1) })}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="ia-btn-danger"
                    onClick={() => {
                      if (sec.image?.startsWith("idb://")) deleteMediaFile(sec.image);
                      onChangeHome({ ...homePage, customSections: list.filter((_, i) => i !== idx) });
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <ImageControl
                label="Optional Section Image"
                src={sec.image || ""}
                onChangeUrl={(val) => updateSec({ image: val })}
                onUpload={(file) =>
                  uploadAndPatch(
                    file,
                    sec.image,
                    (idbKey) => {
                      const next = [...list];
                      next[idx] = { ...sec, image: idbKey };
                      return { ...homePage, customSections: next };
                    },
                    `Custom Home section image "${file.name}" uploaded!`
                  )
                }
                onRemove={() => {
                  if (sec.image?.startsWith("idb://")) deleteMediaFile(sec.image);
                  const next = [...list];
                  next[idx] = { ...sec, image: "" };
                  onSaveHome({ ...homePage, customSections: next }, "Custom section image removed");
                }}
              />

              <textarea
                rows={3}
                className="ia-cms-textarea"
                placeholder="Section body content..."
                value={sec.body || ""}
                onChange={(e) => updateSec({ body: e.target.value })}
              />
            </div>
          );
        })}

        <button
          type="button"
          className="ia-btn-secondary"
          onClick={() =>
            onChangeHome({
              ...homePage,
              customSections: [
                ...(homePage.customSections || []),
                {
                  id: `hsec-${Date.now()}`,
                  title: "New Home Section",
                  body: "Enter section description here.",
                  image: "",
                  hidden: false,
                },
              ],
            })
          }
        >
          + Add Custom Home Section
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          type="button"
          className="ia-btn-primary"
          onClick={() => onSaveHome(homePage, "Home page changes saved!")}
        >
          Save All Home Changes
        </button>
      </div>
    </div>
  );
}

