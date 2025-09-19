import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import SignatureCanvas from "react-signature-canvas";

interface FilaRevision {
  componente: string;
  estado: string;
  accion: string;
  observaciones: string;
}

export default function MantenimientoPreventivoForm() {
  const [form, setForm] = useState({
    cliente: "",
    ubicacion: "",
    fecha: "",
    tecnico: "",
    estadoGeneral: "",
    proximaVisita: "",
  });

  const [detalle, setDetalle] = useState<FilaRevision[]>([
    {
      componente: "Cámaras (limpieza de lente, enfoque, soporte)",
      estado: "",
      accion: "",
      observaciones: "",
    },
    {
      componente: "Grabador DVR/NVR (disco, firmware, ventilación)",
      estado: "",
      accion: "",
      observaciones: "",
    },
    { componente: "UPS / Respaldo de energía", estado: "", accion: "", observaciones: "" },
    { componente: "Switches / PoE", estado: "", accion: "", observaciones: "" },
    { componente: "Cableado y conectores", estado: "", accion: "", observaciones: "" },
    { componente: "Visualización / monitores", estado: "", accion: "", observaciones: "" },
  ]);

  const sigTec = useRef<SignatureCanvas>(null);
  const sigCli = useRef<SignatureCanvas>(null);

  const addRow = () => {
    setDetalle([
      ...detalle,
      { componente: "", estado: "", accion: "", observaciones: "" },
    ]);
  };

  const handleChange = (
    idx: number,
    field: keyof FilaRevision,
    value: string
  ) => {
    const updated = [...detalle];
    updated[idx][field] = value;
    setDetalle(updated);
  };

  const exportPDF = async () => {
    const element = document.getElementById("mantenimiento-preventivo");
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });

    const imgWidthPx = canvas.width;
    const imgHeightPx = canvas.height;

    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    const scale = contentWidth / imgWidthPx;
    const scaledHeight = imgHeightPx * scale;

    let y = 0;
    let page = 0;

    while (y < scaledHeight) {
      if (page > 0) pdf.addPage();

      const sliceCanvas = document.createElement("canvas");
      sliceCanvas.width = imgWidthPx;
      const sliceHeightPx = Math.min(
        imgHeightPx - y / scale,
        pageHeight / scale
      );
      sliceCanvas.height = sliceHeightPx;
      const ctx = sliceCanvas.getContext("2d");
      if (!ctx) break;

      ctx.drawImage(
        canvas,
        0,
        y / scale,
        imgWidthPx,
        sliceHeightPx,
        0,
        0,
        imgWidthPx,
        sliceHeightPx
      );

      const imgData = sliceCanvas.toDataURL("image/png");
      const imgHeightPt = sliceHeightPx * scale;

      pdf.addImage(imgData, "PNG", margin, margin, contentWidth, imgHeightPt);
      y += sliceHeightPx * scale;
      page++;
    }

    pdf.save("MantenimientoPreventivo.pdf");
  };

  const clearSignature = (ref: React.RefObject<SignatureCanvas>) => {
    ref.current?.clear();
  };

  return (
    <div className="p-6 bg-white" id="mantenimiento-preventivo">
      <h2 className="text-xl font-bold mb-4 text-center">
        Planilla de Mantenimiento Preventivo - Sistema CCTV
      </h2>

      {/* Datos principales */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Cliente / Empresa:
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.cliente}
            onChange={(e) => setForm({ ...form, cliente: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Ubicación:
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.ubicacion}
            onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Fecha de mantenimiento:
          </label>
          <input
            type="date"
            className="border w-full h-10 leading-6 px-2"
            value={form.fecha}
            onChange={(e) => setForm({ ...form, fecha: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Técnico responsable:
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.tecnico}
            onChange={(e) => setForm({ ...form, tecnico: e.target.value })}
          />
        </div>
      </div>

      {/* Estado general */}
      <div className="mb-4">
        <label className="block font-medium leading-6 pb-1">
          Estado General del Sistema:
        </label>
        <div className="space-x-4">
          <label>
            <input
              type="radio"
              name="estadoGeneral"
              value="OK"
              checked={form.estadoGeneral === "OK"}
              onChange={(e) =>
                setForm({ ...form, estadoGeneral: e.target.value })
              }
            />{" "}
            OK
          </label>
          <label>
            <input
              type="radio"
              name="estadoGeneral"
              value="Reparar"
              checked={form.estadoGeneral === "Reparar"}
              onChange={(e) =>
                setForm({ ...form, estadoGeneral: e.target.value })
              }
            />{" "}
            Reparar
          </label>
          <label>
            <input
              type="radio"
              name="estadoGeneral"
              value="Observaciones menores"
              checked={form.estadoGeneral === "Observaciones menores"}
              onChange={(e) =>
                setForm({ ...form, estadoGeneral: e.target.value })
              }
            />{" "}
            Observaciones menores
          </label>
        </div>
      </div>

      {/* Detalle de revisión */}
      <h3 className="text-lg font-medium mb-2">
        Detalle de Revisión por Componente
      </h3>
      <div className="overflow-x-auto mb-2">
        <table className="table-auto border w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">Componente</th>
              <th className="border px-2 py-1">Estado (OK / Falla)</th>
              <th className="border px-2 py-1">Acción realizada</th>
              <th className="border px-2 py-1">Observaciones</th>
            </tr>
          </thead>
          <tbody>
            {detalle.map((fila, idx) => (
              <tr key={idx}>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.componente}
                    onChange={(e) =>
                      handleChange(idx, "componente", e.target.value)
                    }
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.estado}
                    onChange={(e) =>
                      handleChange(idx, "estado", e.target.value)
                    }
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.accion}
                    onChange={(e) =>
                      handleChange(idx, "accion", e.target.value)
                    }
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.observaciones}
                    onChange={(e) =>
                      handleChange(idx, "observaciones", e.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addRow}
        className="mb-4 bg-green-600 text-white px-3 py-1 rounded"
      >
        + Añadir fila
      </button>

      {/* Próxima visita */}
      <div className="mb-4">
        <label className="block text-sm font-medium leading-6 pb-1">
          Próxima visita recomendada:
        </label>
        <input
          type="date"
          className="border w-48 h-10 leading-6 px-2"
          value={form.proximaVisita}
          onChange={(e) =>
            setForm({ ...form, proximaVisita: e.target.value })
          }
        />
      </div>

      {/* Firmas */}
      <h3 className="font-medium mb-2">Firma de conformidad</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigTec}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigTec)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Técnico</span>
        </div>
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigCli}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigCli)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Cliente</span>
        </div>
      </div>

      <button
        onClick={exportPDF}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Exportar a PDF
      </button>
    </div>
  );
}
