import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import SignatureCanvas from "react-signature-canvas";

export default function ActaEntregaForm() {
  const [form, setForm] = useState({
    fecha: "",
    proyecto: "",
    cliente: "",
    ubicacion: "",
    camaras: "",
    grabador: "",
    modelo: "",
    almacenamiento: "",
    ups: "",
    otros: "",
    observaciones: "",
  });

  const sigInstalador = useRef<SignatureCanvas>(null);
  const sigSupervisor = useRef<SignatureCanvas>(null);
  const sigCliente = useRef<SignatureCanvas>(null);

  const exportPDF = async () => {
    const element = document.getElementById("acta-entrega");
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

    pdf.save("ActaEntregaCCTV.pdf");
  };

  const clearSignature = (ref: React.RefObject<SignatureCanvas>) => {
    ref.current?.clear();
  };

  return (
    <div className="p-6 bg-white" id="acta-entrega">
      <h2 className="text-xl font-bold mb-4 text-center">
        Acta de Entrega / Recepción de Sistema CCTV
      </h2>

      {/* Datos principales */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Fecha:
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
            Proyecto:
          </label>
          <input
            type="text"
            className="border w-full h-10 leading-6 px-2"
            value={form.proyecto}
            onChange={(e) => setForm({ ...form, proyecto: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Cliente / Empresa:
          </label>
          <input
            type="text"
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
            type="text"
            className="border w-full h-10 leading-6 px-2"
            value={form.ubicacion}
            onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
          />
        </div>
      </div>

      <p className="mb-4">
        Por medio de la presente, se hace constar que el sistema de CCTV
        descrito a continuación ha sido instalado, configurado y entregado en
        perfecto estado de funcionamiento:
      </p>

      {/* Lista de equipos */}
      <ul className="list-disc list-inside mb-4 space-y-2">
        <li>
          Número total de cámaras instaladas:{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1"
            value={form.camaras}
            onChange={(e) => setForm({ ...form, camaras: e.target.value })}
          />
        </li>
        <li>
          Grabador DVR/NVR: Marca{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1"
            value={form.grabador}
            onChange={(e) => setForm({ ...form, grabador: e.target.value })}
          />{" "}
          / Modelo{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1"
            value={form.modelo}
            onChange={(e) => setForm({ ...form, modelo: e.target.value })}
          />
        </li>
        <li>
          Capacidad de almacenamiento:{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1"
            value={form.almacenamiento}
            onChange={(e) =>
              setForm({ ...form, almacenamiento: e.target.value })
            }
          />{" "}
          TB
        </li>
        <li>
          UPS / Sistema de respaldo:{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1 w-64"
            value={form.ups}
            onChange={(e) => setForm({ ...form, ups: e.target.value })}
          />
        </li>
        <li>
          Otros equipos:{" "}
          <input
            className="border-b border-gray-400 focus:outline-none h-8 leading-6 px-1 w-64"
            value={form.otros}
            onChange={(e) => setForm({ ...form, otros: e.target.value })}
          />
        </li>
      </ul>

      <p className="mb-4">
        El cliente declara haber recibido capacitación básica sobre la operación
        del sistema y manifiesta su conformidad con el funcionamiento del mismo.
      </p>

      {/* Observaciones */}
      <label className="block font-medium leading-6 pb-1">
        Observaciones:
      </label>
      <textarea
        className="border p-2 w-full h-24 leading-6"
        value={form.observaciones}
        onChange={(e) => setForm({ ...form, observaciones: e.target.value })}
      />

      {/* Firmas */}
      <h3 className="font-medium mb-2 mt-4">Firmas</h3>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigInstalador}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigInstalador)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Instalador responsable</span>
        </div>
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigSupervisor}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigSupervisor)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Supervisor técnico</span>
        </div>
        <div className="flex flex-col items-center">
          <SignatureCanvas
            ref={sigCliente}
            penColor="black"
            canvasProps={{
              width: 220,
              height: 100,
              className: "border bg-white",
            }}
          />
          <button
            type="button"
            onClick={() => clearSignature(sigCliente)}
            className="text-xs mt-1 text-blue-600"
          >
            Limpiar
          </button>
          <span className="text-sm mt-1">Cliente / Usuario final</span>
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
