import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Layout from "../../components/Template/Layout";

export default function EspaceEtudiant() {
  const navigate = useNavigate();
  const token = localStorage.getItem("cefisi_token");
  const [data, setData] = useState({ etudiant: null, ressources: [], notes: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate("/connexion");
      return;
    }

    fetch("http://localhost:3001/api/etudiant/espace", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((resData) => {
        setData(resData);
        setLoading(false);
      })
      .catch(() => {
        localStorage.removeItem("cefisi_token");
        navigate("/connexion");
      });
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("cefisi_token");
    localStorage.removeItem("cefisi_admin_email");
    localStorage.removeItem("cefisi_role");
    navigate("/connexion");
  };

  if (loading) {
    return (
      <Layout title="ESPACE ÉTUDIANT">
        <div className="p-10 text-center text-gray-500">Chargement de votre espace personnel...</div>
      </Layout>
    );
  }

  return (
    <Layout title="MON ESPACE PERSONNEL — LECTURE SEULE">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8 text-gray-800">
        
        {/* Bandeau étudiant */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#1a56db] mb-2">
              Accès Étudiant 
            </span>
            <h1 className="text-xl font-bold text-gray-900">Bienvenue, {data.etudiant?.email}</h1>
            <p className="text-xs text-gray-500">
              Consultez vos supports de formation et vos résultats d&apos;évaluation.
            </p>
          </div>
       
        </div>

        {/* Section Notes */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Mes notes et évaluations</h2>
          {data.notes.length === 0 ? (
            <p className="text-sm text-gray-500">Aucune note publiée pour le moment.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Module / Matière</th>
                    <th className="px-4 py-3">Note</th>
                    <th className="px-4 py-3 rounded-r-lg">Appréciation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.notes.map((n) => (
                    <tr key={n.id}>
                      <td className="px-4 py-3 font-medium text-gray-900">{n.matiere}</td>
                      <td className="px-4 py-3 font-bold text-[#1a56db]">{n.note} / 20</td>
                      <td className="px-4 py-3 text-gray-600">{n.commentaire || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Section Ressources pédagogiques */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Ressources et supports de cours</h2>
          {data.ressources.length === 0 ? (
            <p className="text-sm text-gray-500">Aucune ressource disponible.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.ressources.map((r) => (
                <div key={r.id} className="p-4 rounded-xl bg-[#f4f5f7] border border-gray-200 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#1a73b8]">{r.formation || "Général"}</span>
                    <h3 className="font-bold text-gray-900 text-sm mt-1">{r.titre}</h3>
                    <p className="text-xs text-gray-600 mt-1">{r.description}</p>
                  </div>
                  {r.lien_fichier && (
                    <a
                      href={r.lien_fichier}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-[#1a56db] hover:underline"
                    >
                      Consulter le document →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}