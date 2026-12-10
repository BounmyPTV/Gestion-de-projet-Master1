import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../../components/Template/Layout";

export default function AdminPages() {
  const navigate = useNavigate();
  const token = localStorage.getItem("cefisi_token");

  const [pages, setPages] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Champs principaux de la page
  const [menuTitle, setMenuTitle] = useState("");
  const [bannerTitle, setBannerTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [rncpInfo, setRncpInfo] = useState("Titre RNCP de niveau 7 (bac+5) éligible CPF");
  const [duration, setDuration] = useState("750 heures sur une année");
  const [sessionTitle, setSessionTitle] = useState("Prochaine session : ouvert aux candidatures");
  const [sessionDetails, setSessionDetails] = useState("Contactez-nous dès à présent pour candidater.");

  // Sections détaillées
  const [activites, setActivites] = useState([""]);
  const [evaluations, setEvaluations] = useState([
    { titre: "Évaluation 1 du bloc 1 :", description: "Soutenance orale avec remise d'un rapport écrit." },
  ]);
  const [positionnement, setPositionnement] = useState("");
  const [objectif, setObjectif] = useState("");
  const [publicCible, setPublicCible] = useState("");

  // Blocs de compétences dynamiques
  const [blocs, setBlocs] = useState([
    {
      title: "Bloc 1 : Compétences fondamentales",
      columns: [{ heading: "Sous-compétences", items: [""] }],
    },
  ]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchPages();
  }, [token, navigate]);

  const fetchPages = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/pages");
      const data = await res.json();
      if (Array.isArray(data)) setPages(data);
    } catch {
      setError("Impossible de charger la liste des pages.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("cefisi_token");
    localStorage.removeItem("cefisi_admin_email");
    navigate("/login");
  };

  // Gestion dynamique des blocs de compétences
  const addBloc = () => {
    setBlocs([
      ...blocs,
      {
        title: `Bloc ${blocs.length + 1} : Nouveau bloc de compétences`,
        columns: [{ heading: "Domaine de compétence", items: [""] }],
      },
    ]);
  };

  const addColumnToBloc = (blocIdx) => {
    const copy = [...blocs];
    copy[blocIdx].columns.push({ heading: "Nouvelle colonne", items: [""] });
    setBlocs(copy);
  };

  const addItemToColumn = (blocIdx, colIdx) => {
    const copy = [...blocs];
    copy[blocIdx].columns[colIdx].items.push("");
    setBlocs(copy);
  };

  const handleCreatePage = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      slug: menuTitle,
      menu_title: menuTitle,
      banner_title: bannerTitle,
      subtitle,
      rncp_info: rncpInfo,
      duration,
      session_title: sessionTitle,
      session_details: sessionDetails,
      content: {
        activites: activites.filter((a) => a.trim() !== ""),
        evaluations: evaluations.filter((ev) => ev.titre.trim() !== ""),
        positionnement,
        objectif,
        publicCible,
        blocs: blocs.map((b, idx) => ({
          id: `bloc-${idx + 1}`,
          title: b.title,
          gridCols: b.columns.length >= 3 ? 3 : 2,
          columns: b.columns.map((c) => ({
            heading: c.heading,
            items: c.items.filter((i) => i.trim() !== ""),
          })),
        })),
      },
    };

    try {
      const res = await fetch("http://localhost:3001/api/pages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.erreur || "Erreur lors de la création");

      setMessage(`Page "${menuTitle}" créée avec succès ! Elle est maintenant visible dans le menu.`);
      setMenuTitle("");
      setBannerTitle("");
      setSubtitle("");
      fetchPages();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Supprimer définitivement la page "${title}" ?`)) return;
    try {
      await fetch(`http://localhost:3001/api/pages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPages();
    } catch {
      setError("Erreur lors de la suppression.");
    }
  };

  return (
    <Layout title="ADMINISTRATION — CRÉATION DE PAGES SANS CODE">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-10 text-gray-800">
        
        {/* Barre supérieure Admin */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Gestionnaire de pages CEFISI</h1>
            <p className="text-xs text-gray-500">
              Ajoutez ou supprimez des pages de formation directement en base de données sans écrire de code.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-700 text-xs font-semibold cursor-pointer transition-colors"
          >
            Se déconnecter
          </button>
        </div>

        {/* Liste des pages dynamiques existantes */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Pages publiées dynamiquement ({pages.length})
          </h2>
          {pages.length === 0 ? (
            <p className="text-sm text-gray-500">Aucune page dynamique créée pour le moment.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {pages.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[#1a56db] text-sm">{p.menu_title}</p>
                    <p className="text-xs text-gray-500">
                      URL : <code className="bg-gray-100 px-1.5 py-0.5 rounded">/formation/{p.slug}</code> — {p.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/formation/${p.slug}`)}
                      className="px-3 py-1.5 rounded-lg bg-blue-50 text-[#1a56db] hover:bg-blue-100 text-xs font-semibold cursor-pointer"
                    >
                      Voir la page
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id, p.menu_title)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-semibold cursor-pointer"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Formulaire visuel de création d'une nouvelle page */}
        <form onSubmit={handleCreatePage} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
            + Créer une nouvelle page de formation
          </h2>

          {message && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
              {message}
            </div>
          )}
          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
              {error}
            </div>
          )}

          {/* 1. Informations générales */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Nom dans le menu latéral *</label>
              <input
                type="text"
                required
                value={menuTitle}
                onChange={(e) => setMenuTitle(e.target.value)}
                placeholder="Ex: Cybersécurité & Réseaux"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Titre de la bannière haute *</label>
              <input
                type="text"
                required
                value={bannerTitle}
                onChange={(e) => setBannerTitle(e.target.value)}
                placeholder="Ex: FORMATION EXPERT CYBERSÉCURITÉ"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Intitulé complet du diplôme *</label>
              <input
                type="text"
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Ex: Architecte en sécurité des systèmes d'information"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Durée & rythme</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Certification / Financement</label>
              <input
                type="text"
                value={rncpInfo}
                onChange={(e) => setRncpInfo(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Titre prochaine session</label>
              <input
                type="text"
                value={sessionTitle}
                onChange={(e) => setSessionTitle(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* 2. Les 3 cartes : Positionnement / Objectif / Public */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#1a73b8] mb-1">Carte : Positionnement</label>
              <textarea
                rows={4}
                value={positionnement}
                onChange={(e) => setPositionnement(e.target.value)}
                placeholder="Description du rôle métier..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1a73b8] mb-1">Carte : Objectif</label>
              <textarea
                rows={4}
                value={objectif}
                onChange={(e) => setObjectif(e.target.value)}
                placeholder="Objectifs visés à l'issue de la formation..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1a73b8] mb-1">Carte : Public & Prérequis</label>
              <textarea
                rows={4}
                value={publicCible}
                onChange={(e) => setPublicCible(e.target.value)}
                placeholder="Public concerné et prérequis..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* 3. Liste des activités */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-gray-700">Activités couvertes</label>
              <button
                type="button"
                onClick={() => setActivites([...activites, ""])}
                className="text-xs font-semibold text-[#1a56db] hover:underline cursor-pointer"
              >
                + Ajouter une activité
              </button>
            </div>
            {activites.map((act, idx) => (
              <input
                key={idx}
                type="text"
                value={act}
                onChange={(e) => {
                  const copy = [...activites];
                  copy[idx] = e.target.value;
                  setActivites(copy);
                }}
                placeholder={`Activité ${idx + 1}`}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            ))}
          </div>

          {/* 4. Blocs de compétences dynamiques */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase text-gray-700">Blocs de compétences (Accordéon)</label>
              <button
                type="button"
                onClick={addBloc}
                className="px-3 py-1 rounded-lg bg-blue-50 text-[#1a56db] text-xs font-semibold cursor-pointer"
              >
                + Ajouter un bloc
              </button>
            </div>

            {blocs.map((bloc, bIdx) => (
              <div key={bIdx} className="p-4 rounded-xl bg-[#f4f5f7] border border-gray-200 space-y-3">
                <input
                  type="text"
                  value={bloc.title}
                  onChange={(e) => {
                    const copy = [...blocs];
                    copy[bIdx].title = e.target.value;
                    setBlocs(copy);
                  }}
                  className="w-full rounded-lg bg-white border border-gray-300 px-3 py-2 text-sm font-semibold text-[#1a56db]"
                />

                {bloc.columns.map((col, cIdx) => (
                  <div key={cIdx} className="pl-4 border-l-2 border-[#1a73b8] space-y-2">
                    <input
                      type="text"
                      value={col.heading}
                      onChange={(e) => {
                        const copy = [...blocs];
                        copy[bIdx].columns[cIdx].heading = e.target.value;
                        setBlocs(copy);
                      }}
                      placeholder="Titre de la colonne"
                      className="w-full rounded-lg bg-white border border-gray-300 px-3 py-1.5 text-xs font-bold"
                    />
                    {col.items.map((item, iIdx) => (
                      <input
                        key={iIdx}
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const copy = [...blocs];
                          copy[bIdx].columns[cIdx].items[iIdx] = e.target.value;
                          setBlocs(copy);
                        }}
                        placeholder={`Compétence ${iIdx + 1}`}
                        className="w-full rounded-lg bg-white border border-gray-300 px-3 py-1.5 text-xs"
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => addItemToColumn(bIdx, cIdx)}
                      className="text-xs text-[#1a56db] hover:underline cursor-pointer"
                    >
                      + Ajouter une ligne de compétence
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addColumnToBloc(bIdx)}
                  className="text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  + Ajouter une colonne dans ce bloc
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#881337] hover:bg-[#9f1239] text-white font-bold text-sm cursor-pointer transition-colors"
          >
            Publier la nouvelle page sur le site
          </button>
        </form>
      </div>
    </Layout>
  );
}