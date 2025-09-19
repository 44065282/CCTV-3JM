import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface FilaCamara {
  numero: number;
  ubicacion: string;
  tipo: string;
  ip: string;
  observaciones: string;
}

export default function LayoutCamarasForm() {
  const [proyecto, setProyecto] = useState("");
  const [fecha, setFecha] = useState("");
  const [fotoPlano, setFotoPlano] = useState<string | null>(null);
  const [tabla, setTabla] = useState<FilaCamara[]>([
    { numero: 1, ubicacion: "", tipo: "", ip: "", observaciones: "" },
    { numero: 2, ubicacion: "", tipo: "", ip: "", observaciones: "" },
    { numero: 3, ubicacion: "", tipo: "", ip: "", observaciones: "" },
    { numero: 4, ubicacion: "", tipo: "", ip: "", observaciones: "" },
    { numero: 5, ubicacion: "", tipo: "", ip: "", observaciones: "" },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const addRow = () => {
    setTabla([
      ...tabla,
      {
        numero: tabla.length + 1,
        ubicacion: "",
        tipo: "",
        ip: "",
        observaciones: "",
      },
    ]);
  };

  const handleChangeFila = (
    index: number,
    campo: keyof FilaCamara,
    valor: string
  ) => {
    const updated = [...tabla];
    updated[index][campo] = valor;
    setTabla(updated);
  };

  const handleFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFotoPlano(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const exportPDF = async () => {
    const element = document.getElementById("layout-camaras");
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

    pdf.save("LayoutCamaras.pdf");
  };

  return (
    <div className="p-6 bg-white" id="layout-camaras">
      <h2 className="text-xl font-bold mb-4 text-center">
        Layout de Cámaras - Sistema CCTV
      </h2>

      {/* Datos principales */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Proyecto:
          </label>
          <input
            type="text"
            className="border w-full h-10 leading-6 px-2"
            value={proyecto}
            onChange={(e) => setProyecto(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Fecha:
          </label>
          <input
            type="date"
            className="border w-full h-10 leading-6 px-2"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>
      </div>

      {/* Foto o croquis */}
      <div className="mb-4">
        <label className="block text-sm font-medium leading-6 pb-1">
          Plano / Croquis de ubicación de cámaras:
        </label>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFoto}
          className="mb-2"
        />
        {fotoPlano && (
          <img
            src={fotoPlano}
            alt="Plano"
            className="border max-h-64 object-contain"
          />
        )}
      </div>

      {/* Tabla */}
      <h3 className="text-lg font-medium mb-2">Tabla de cámaras</h3>
      <div className="overflow-x-auto">
        <table className="table-auto border w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">N.º</th>
              <th className="border px-2 py-1">Ubicación</th>
              <th className="border px-2 py-1">Tipo de cámara</th>
              <th className="border px-2 py-1">IP / Canal</th>
              <th className="border px-2 py-1">Observaciones</th>
            </tr>
          </thead>
          <tbody>
            {tabla.map((fila, idx) => (
              <tr key={fila.numero}>
                <td className="border px-2 text-center">{fila.numero}</td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.ubicacion}
                    onChange={(e) =>
                      handleChangeFila(idx, "ubicacion", e.target.value)
                    }
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.tipo}
                    onChange={(e) =>
                      handleChangeFila(idx, "tipo", e.target.value)
                    }
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.ip}
                    onChange={(e) => handleChangeFila(idx, "ip", e.target.value)}
                  />
                </td>
                <td className="border px-2">
                  <input
                    className="w-full h-8 leading-6 px-1 border-0 focus:ring-0"
                    value={fila.observaciones}
                    onChange={(e) =>
                      handleChangeFila(idx, "observaciones", e.target.value)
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
        className="mt-3 bg-green-600 text-white px-3 py-1 rounded"
      >
        + Añadir fila
      </button>

      <div className="mt-6">
        <button
          onClick={exportPDF}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Exportar a PDF
        </button>
      </div>
    </div>
  );
}
