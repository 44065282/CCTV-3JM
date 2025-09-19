import React, { useState } from "react";
import VisitaPreviaForm from "./VisitaPreviaForm";
import MantenimientoPreventivoForm from "./MantenimientoPreventivoForm";
import ActaEntregaForm from "./ActaEntregaForm";
import LayoutCamarasForm from "./LayoutCamarasForm";
import ChecklistInstalacionForm from "./ChecklistInstalacionForm";

export default function CCTVManagerApp() {
  const [view, setView] = useState<
    "menu" | "visita" | "mantenimiento" | "acta" | "layout" | "checklist"
  >("menu");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {view === "menu" && (
        <div className="max-w-md mx-auto space-y-4">
          <h1 className="text-2xl font-bold text-center mb-4">
            CCTV Manager App
          </h1>
          <button
            onClick={() => setView("visita")}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded"
          >
            Visita Técnica Previa
          </button>
          <button
            onClick={() => setView("mantenimiento")}
            className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded"
          >
            Mantenimiento Preventivo
          </button>
          <button
            onClick={() => setView("acta")}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white p-3 rounded"
          >
            Acta de Entrega / Recepción
          </button>
          <button
            onClick={() => setView("layout")}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white p-3 rounded"
          >
            Layout de Cámaras
          </button>
          <button
            onClick={() => setView("checklist")}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-3 rounded"
          >
            Checklist de Instalación
          </button>
        </div>
      )}

      {view === "visita" && (
        <div>
          <VisitaPreviaForm />
          <button
            onClick={() => setView("menu")}
            className="mt-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            ← Volver al menú
          </button>
        </div>
      )}

      {view === "mantenimiento" && (
        <div>
          <MantenimientoPreventivoForm />
          <button
            onClick={() => setView("menu")}
            className="mt-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            ← Volver al menú
          </button>
        </div>
      )}

      {view === "acta" && (
        <div>
          <ActaEntregaForm />
          <button
            onClick={() => setView("menu")}
            className="mt-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            ← Volver al menú
          </button>
        </div>
      )}

      {view === "layout" && (
        <div>
          <LayoutCamarasForm />
          <button
            onClick={() => setView("menu")}
            className="mt-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            ← Volver al menú
          </button>
        </div>
      )}

      {view === "checklist" && (
        <div>
          <ChecklistInstalacionForm />
          <button
            onClick={() => setView("menu")}
            className="mt-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            ← Volver al menú
          </button>
        </div>
      )}
    </div>
  );
}
