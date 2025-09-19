import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import SignatureCanvas from "react-signature-canvas";

export default function ChecklistInstalacionForm() {
  const [form, setForm] = useState({
    proyecto: "",
    cliente: "",
    ubicacion: "",
    fecha: "",
    responsable: "",
    equipo: "",
    orden: "",
    objetivo: "",
    totalCamaras: "",
    resolucion: "",
    grabador: "",
    modeloGrabador: "",
    almacenamiento: "",
    alimentacion: "",
    observaciones: "",
  });

  const [infraestructura, setInfraestructura] = useState([
    {
      item: "Canalización (bandejas, tuberías) instalada y etiquetada",
      cumple: false,
      obs: "",
    },
    {
      item: "Cableado UTP / Coaxial con conectores certificados",
      cumple: false,
      obs: "",
    },
    { item: "Etiquetado de puntos de red/cámara", cumple: false, obs: "" },
    { item: "Toma de corriente dedicada y aterrizada", cumple: false, obs: "" },
    { item: "UPS / respaldo de energía instalado", cumple: false, obs: "" },
  ]);

  const [camaras, setCamaras] = useState([
    { n: 1, ubicacion: "", modelo: "", ip: "", estado: "", angulo: "", obs: "" },
  ]);

  const sigInst = useRef<SignatureCanvas>(null);
  const sigSup = useRef<SignatureCanvas>(null);
  const sigCli = useRef<SignatureCanvas>(null);

  const addInfraRow = () => {
    setInfraestructura([
      ...infraestructura,
      { item: "", cumple: false, obs: "" },
    ]);
  };

  const addCamaraRow = () => {
    setCamaras([
      ...camaras,
      {
        n: camaras.length + 1,
        ubicacion: "",
        modelo: "",
        ip: "",
        estado: "",
        angulo: "",
        obs: "",
      },
    ]);
  };

  const clearSignature = (ref: React.RefObject<SignatureCanvas>) =>
    ref.current?.clear();

  const exportPDF = async () => {
    const element = document.getElementById("checklist-instalacion");
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#fff",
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
    pdf.save("ChecklistInstalacion.pdf");
  };

  return (
    <div className="p-6 bg-white" id="checklist-instalacion">
      <h2 className="text-xl font-bold mb-4 text-center">
        Checklist / Informe de Instalación de CCTV
      </h2>

      {/* 1️⃣ Datos del Proyecto */}
      <h3 className="font-semibold mb-2">1️⃣ Datos del Proyecto</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Nombre del proyecto
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.proyecto}
            onChange={(e) => setForm({ ...form, proyecto: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Cliente / Empresa
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.cliente}
            onChange={(e) => setForm({ ...form, cliente: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Ubicación
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.ubicacion}
            onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Fecha de instalación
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
            Responsable técnico
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.responsable}
            onChange={(e) =>
              setForm({ ...form, responsable: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Equipo instalador
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.equipo}
            onChange={(e) => setForm({ ...form, equipo: e.target.value })}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium leading-6 pb-1">
            N.º de orden / referencia interna
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.orden}
            onChange={(e) => setForm({ ...form, orden: e.target.value })}
          />
        </div>
      </div>

      {/* 2️⃣ Alcance y Especificaciones */}
      <h3 className="font-semibold mb-2">2️⃣ Alcance y Especificaciones</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Objetivo del sistema
          </label>
          <div className="space-y-1">
            <label className="block">
              <input
                type="radio"
                name="objetivo"
                value="Vigilancia general"
                checked={form.objetivo === "Vigilancia general"}
                onChange={(e) =>
                  setForm({ ...form, objetivo: e.target.value })
                }
              />{" "}
              Vigilancia general
            </label>
            <label className="block">
              <input
                type="radio"
                name="objetivo"
                value="Control de accesos"
                checked={form.objetivo === "Control de accesos"}
                onChange={(e) =>
                  setForm({ ...form, objetivo: e.target.value })
                }
              />{" "}
              Control de accesos
            </label>
            <label className="block">
              <input
                type="radio"
                name="objetivo"
                value="Otro"
                checked={form.objetivo === "Otro"}
                onChange={(e) =>
                  setForm({ ...form, objetivo: e.target.value })
                }
              />{" "}
              Otro
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            N.º total de cámaras
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.totalCamaras}
            onChange={(e) =>
              setForm({ ...form, totalCamaras: e.target.value })
            }
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium leading-6 pb-1">
            Resolución requerida
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.resolucion}
            onChange={(e) =>
              setForm({ ...form, resolucion: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Grabador (DVR/NVR) Marca
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.grabador}
            onChange={(e) => setForm({ ...form, grabador: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Modelo
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.modeloGrabador}
            onChange={(e) =>
              setForm({ ...form, modeloGrabador: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Capacidad de almacenamiento (TB)
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.almacenamiento}
            onChange={(e) =>
              setForm({ ...form, almacenamiento: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium leading-6 pb-1">
            Alimentación
          </label>
          <input
            className="border w-full h-10 leading-6 px-2"
            value={form.alimentacion}
            onChange={(e) =>
              setForm({ ...form, alimentacion: e.target.value })
            }
          />
        </div>
      </div>

      {/* 3️⃣ Infraestructura y Cableado */}
<h3 className="font-semibold mb-2">3️⃣ Infraestructura y Cableado</h3>
<table className="w-full border mb-4">
  <thead>
    <tr className="bg-gray-100 text-left">
      <th className="border px-2 py-1 w-1/2">Ítem</th>
      <th className="border px-2 py-1">Cumple</th>
      <th className="border px-2 py-1 w-1/3">Observaciones</th>
    </tr>
  </thead>
  <tbody>
    {infraestructura.map((row, idx) => (
      <tr key={idx}>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={row.item}
            onChange={(e) => {
              const copy = [...infraestructura];
              copy[idx].item = e.target.value;
              setInfraestructura(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1 text-center">
          <input
            type="checkbox"
            checked={row.cumple}
            onChange={(e) => {
              const copy = [...infraestructura];
              copy[idx].cumple = e.target.checked;
              setInfraestructura(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={row.obs}
            onChange={(e) => {
              const copy = [...infraestructura];
              copy[idx].obs = e.target.value;
              setInfraestructura(copy);
            }}
          />
        </td>
      </tr>
    ))}
  </tbody>
</table>
<button
  type="button"
  className="mb-4 px-3 py-1 bg-gray-200 rounded"
  onClick={addInfraRow}
>
  + Añadir fila
</button>

     {/* 4️⃣ Instalación de Cámaras */}
<h3 className="font-semibold mb-2">4️⃣ Instalación de Cámaras</h3>
<table className="w-full border mb-4">
  <thead>
    <tr className="bg-gray-100">
      <th className="border px-2 py-1">N.º</th>
      <th className="border px-2 py-1">Ubicación</th>
      <th className="border px-2 py-1">Modelo</th>
      <th className="border px-2 py-1">IP asignada</th>
      <th className="border px-2 py-1">Estado físico</th>
      <th className="border px-2 py-1">Ángulo y enfoque</th>
      <th className="border px-2 py-1">Observaciones</th>
    </tr>
  </thead>
  <tbody>
    {camaras.map((cam, idx) => (
      <tr key={idx}>
        <td className="border px-2 py-1 text-center">{cam.n}</td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.ubicacion}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].ubicacion = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.modelo}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].modelo = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.ip}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].ip = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.estado}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].estado = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.angulo}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].angulo = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
        <td className="border px-2 py-1">
          <input
            className="w-full h-9 leading-6 px-2"
            value={cam.obs}
            onChange={(e) => {
              const copy = [...camaras];
              copy[idx].obs = e.target.value;
              setCamaras(copy);
            }}
          />
        </td>
      </tr>
    ))}
  </tbody>
</table>
<button
  type="button"
  className="mb-4 px-3 py-1 bg-gray-200 rounded"
  onClick={addCamaraRow}
>
  + Añadir fila
</button>

      {/* 5️⃣ Configuración y Pruebas */}
      <h3 className="font-semibold mb-2">5️⃣ Configuración y Pruebas</h3>
      <div className="mb-4 space-y-1">
        {[
          "Asignación de IPs y nomenclatura realizada",
          "Ajuste de fecha/hora en grabador y cámaras",
          "Grabación y reproducción verificadas",
          "Ajustes de resolución y bitrate configurados",
          "Creación de usuarios y contraseñas seguras",
          "Acceso remoto / App móvil configurado",
          "Prueba de respaldo de energía (UPS)",
        ].map((txt, idx) => (
          <label key={idx} className="block">
            <input type="checkbox" className="mr-2" /> {txt}
          </label>
        ))}
      </div>

      {/* 6️⃣ Validación Final */}
      <h3 className="font-semibold mb-2">6️⃣ Validación Final</h3>
      <div className="mb-4 space-y-1">
        {[
          "Todas las cámaras visibles en el monitor principal",
          "Grabación continua y por eventos verificada",
          "Notificación de alarmas (si aplica) configurada",
          "Cliente capacitado en uso básico",
          "Documentación técnica entregada (manuales, diagramas, IPs, claves)",
        ].map((txt, idx) => (
          <label key={idx} className="block">
            <input type="checkbox" className="mr-2" /> {txt}
          </label>
        ))}
      </div>

      {/* 7️⃣ Observaciones Generales */}
      <h3 className="font-semibold mb-2">7️⃣ Observaciones Generales</h3>
      <textarea
        rows={3}
        className="border w-full px-2 py-1 mb-4 leading-6"
        value={form.observaciones}
        onChange={(e) => setForm({ ...form, observaciones: e.target.value })}
      />

      {/* 8️⃣ Firmas */}
      <h3 className="font-semibold mb-2">8️⃣ Aprobación</h3>
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[
          { ref: sigInst, label: "Instalador responsable" },
          { ref: sigSup, label: "Supervisor técnico" },
          { ref: sigCli, label: "Cliente / Usuario final" },
        ].map((sig, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <SignatureCanvas
              ref={sig.ref}
              penColor="black"
              canvasProps={{
                width: 220,
                height: 100,
                className: "border bg-white",
              }}
            />
            <button
              type="button"
              onClick={() => clearSignature(sig.ref)}
              className="text-xs mt-1 text-blue-600"
            >
              Limpiar
            </button>
            <span className="text-sm mt-1">{sig.label}</span>
          </div>
        ))}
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
