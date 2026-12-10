import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Layout from "../../components/Template/Layout";

export default function DynamicFormation() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openBlocs, setOpenBlocs] = useState({ "bloc-1": true });

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3001/api/pages/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setPage(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <Layout title="CHARGEMENT...">
        <div className="p-12 text-center text-gray-500">Chargement de la formation...</div>
      </Layout>
    );
  }

  if (!page) {
    return (
      <Layout title="PAGE INTROUVABLE">
        <div className="p-12 text-center text-red-600 font-semibold">
          Cette formation n'existe pas ou a été supprimée.
        </div>
      </Layout>
    );
  }

  const content = page.content || {};
  const activites = content.activites || [];
  const blocs = content.blocs || [];

  return (
    <Layout title={page.banner_title}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 text-gray-800">
        
        {/* En-tête */}
        <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm">
          {page.duration && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#1a56db] border border-blue-200/70 mb-3">
              {page.duration}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{page.subtitle}</h1>
          {page.rncp_info && <p className="mt-2 text-base text-[#1a56db] font-medium">{page.rncp_info}</p>}
        </div>

        {/* Encart Session */}
        {page.session_title && (
          <div className="bg-[#f3f4f6] border border-gray-200 border-l-4 border-l-[#7e22ce] rounded-2xl p-6 mb-10 shadow-xs">
            <h2 className="text-lg font-semibold text-[#7e22ce] mb-1">{page.session_title}</h2>
            <p className="text-sm text-gray-700">{page.session_details}</p>
          </div>
        )}

        {/* Activités */}
        {activites.length > 0 && (
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 mb-10 shadow-xs">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Activités</h2>
            <ol className="space-y-3 text-sm text-gray-800">
              {activites.map((act, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#f4f5f7]">
                  <span className="shrink-0 size-6 rounded-full bg-[#1a73b8] text-white text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span>{act}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* 3 Cartes : Positionnement / Objectif / Public */}
        {(content.positionnement || content.objectif || content.publicCible) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="bg-[#1a73b8] text-white text-center py-3 font-semibold">Positionnement</div>
              <div className="p-6 text-sm text-[#1a56db] whitespace-pre-line">{content.positionnement}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="bg-[#1a73b8] text-white text-center py-3 font-semibold">Objectif</div>
              <div className="p-6 text-sm text-gray-800 whitespace-pre-line">{content.objectif}</div>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="bg-[#1a73b8] text-white text-center py-3 font-semibold">Public</div>
              <div className="p-6 text-sm text-[#1a56db] whitespace-pre-line">{content.publicCible}</div>
            </div>
          </div>
        )}

        {/* Blocs de compétences */}
        {blocs.length > 0 && (
          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-[#f4f5f7] shadow-xs">
            {blocs.map((bloc, idx) => {
              const isOpen = !!openBlocs[bloc.id];
              return (
                <div key={bloc.id} className={idx !== 0 ? "border-t border-gray-200" : ""}>
                  <button
                    type="button"
                    onClick={() => setOpenBlocs((p) => ({ ...p, [bloc.id]: !p[bloc.id] }))}
                    className="w-full cursor-pointer flex items-center justify-between px-5 py-4 bg-white text-left"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#1a56db]">
                      {isOpen ? "−" : "+"} {bloc.title}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="p-6 bg-[#f4f5f7] grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {bloc.columns?.map((col, cIdx) => (
                        <div key={cIdx} className="bg-white rounded-xl p-5 border border-gray-200">
                          <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">{col.heading}</h3>
                          <ol className="list-decimal ml-4 space-y-1.5 text-sm text-gray-700">
                            {col.items?.map((item, iIdx) => (
                              <li key={iIdx}>{item}</li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}