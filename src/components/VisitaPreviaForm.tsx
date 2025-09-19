import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import SignatureCanvas from "react-signature-canvas";

export default function VisitaPreviaForm() {
  const [form, setForm] = useState({
    cliente: "",
    ubicacion: "",
    fecha: "",
    responsable: "",
    croquis: null as File | null,
    puntos: "",
    altura: "",
    distancias: "",
    ubicacionGrabador: "",
    red: "",
    ambiente: "",
    recomendaciones: "",
  });

  const sigResp = useRef<SignatureCanvas>(null);
  const sigCli = useRef<SignatureCanvas>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, croquis: e.target.files[0] });
    }
  };

  const clearSignature = (ref: React.RefObject<SignatureCanvas>) => {
    ref.current?.clear();
  };

  const exportPDF = async () => {
    const element = document.getElementById("visita-previa");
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

    pdf.save("VisitaTecnicaPrevia.pdf");
  };

  return (
    <div className="p-6 bg-white" id="visita-previa">
      <h2 className="text-xl font-bold mb-4 text-center">
        Informe de Visita Técnica Previa - Sistema CCTV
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
            Fecha de visita:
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
            Responsable de la visita:
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.responsable}
            onChange={(e) =>
              setForm({ ...form, responsable: e.target.value })
            }
          />
        </div>
      </div>

      {/* Observaciones del sitio */}
      <h3 className="font-medium mb-2">Observaciones del Sitio</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Croquis / puntos sugeridos para cámaras
          </label>
          <textarea
            className="border w-full h-20 leading-6 px-2"
            value={form.puntos}
            onChange={(e) => setForm({ ...form, puntos: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Altura disponible para montaje
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.altura}
            onChange={(e) => setForm({ ...form, altura: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Distancias aproximadas para cableado
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.distancias}
            onChange={(e) =>
              setForm({ ...form, distancias: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Ubicación sugerida de grabador / UPS
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.ubicacionGrabador}
            onChange={(e) =>
              setForm({ ...form, ubicacionGrabador: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Disponibilidad de red y alimentación
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.red}
            onChange={(e) => setForm({ ...form, red: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Condiciones ambientales (iluminación, polvo, humedad)
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.ambiente}
            onChange={(e) =>
              setForm({ ...form, ambiente: e.target.value })
            }
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium leading-6 pb-1">
            Recomendaciones iniciales
          </label>
          <textarea
            className="border w-full h-20 leading-6 px-2"
            value={form.recomendaciones}
            onChange={(e) =>
              setForm({ ...form, recomendaciones: e.target.value })
            }
          />
        </div>
      </div>

      {/* Croquis o fotos */}
      <div className="mb-4">
        <label className="block text-sm font-medium leading-6 pb-1">
          Espacio para Croquis o Fotografías:
        </label>
        <input type="file" accept="image/*" onChange={handleFile} />
        {form.croquis && (
          <img
            src={URL.createObjectURL(form.croquis)}
            alt="Croquis"
            className="mt-2 max-h-64 border"
          />
        )}
      </div>

      {/* Firmas */}
      <h3 className="font-medium mb-2">Firmas</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigResp}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigResp)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Responsable de la visita</span>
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
          <span className="text-sm mt-1">Cliente / Representante</span>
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
