"use client";
import { useMemo, useState } from "react";

/**
 * SafeSystem Dashboard (ES)
 * - Barra lateral (español)
 * - Header con búsqueda
 * - Tarjetas KPI
 * - Tabla de Equipos
 * - Modal “Agregar equipo” con foco y escritura OK
 * - Sin dependencias externas
 */

export default function Page() {
  // ========= Datos iniciales =========
  const initialEquipment = [
    {
      id: "1",
      nombre: "HVAC System",
      ubicacion: "Edificio Principal - Piso 1",
      estado: "operativo", // operativo | mantenimiento | fuera-de-servicio
      ultimaMantencion: "2023-05-15",
      proximaMantencion: "2023-11-15",
    },
    {
      id: "2",
      nombre: "Elevador #1",
      ubicacion: "Edificio Principal",
      estado: "mantenimiento",
      ultimaMantencion: "2023-06-20",
      proximaMantencion: "2023-12-20",
    },
    {
      id: "3",
      nombre: "Sistema Contra Incendios",
      ubicacion: "Almacén",
      estado: "operativo",
      ultimaMantencion: "2023-04-10",
      proximaMantencion: "2023-10-10",
    },
    {
      id: "4",
      nombre: "Generador",
      ubicacion: "Sótano",
      estado: "fuera-de-servicio",
      ultimaMantencion: "2023-03-05",
      proximaMantencion: "2023-09-05",
    },
  ];

  const [equipos, setEquipos] = useState(initialEquipment);
  const [busqueda, setBusqueda] = useState("");
  const [mostrarAgregar, setMostrarAgregar] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    ubicacion: "",
    estado: "operativo",
    ultimaMantencion: "",
    proximaMantencion: "",
  });

  // ========= KPIs =========
  const total = equipos.length;
  const enMantenimiento = equipos.filter((e) => e.estado === "mantenimiento").length;
  const fueraServicio = equipos.filter((e) => e.estado === "fuera-de-servicio").length;

  // ========= Filtro de búsqueda =========
  const filtrados = useMemo(() => {
    if (!busqueda.trim()) return equipos;
    const s = busqueda.toLowerCase();
    return equipos.filter(
      (e) =>
        e.nombre.toLowerCase().includes(s) ||
        e.ubicacion.toLowerCase().includes(s) ||
        e.estado.toLowerCase().includes(s)
    );
  }, [busqueda, equipos]);

  // ========= Agregar equipo =========
  const agregarEquipo = () => {
    if (!form.nombre || !form.ubicacion || !form.ultimaMantencion || !form.proximaMantencion) return;
    const id = String(Date.now());
    setEquipos((prev) => [...prev, { id, ...form }]);
    setForm({
      nombre: "",
      ubicacion: "",
      estado: "operativo",
      ultimaMantencion: "",
      proximaMantencion: "",
    });
    setMostrarAgregar(false);
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon" />
          <span className="brand-name">SafeSystem</span>
        </div>

        <nav className="nav">
          <a className="nav-item active">
            <span className="nav-dot" />
            Tablero
          </a>
          <a className="nav-item">
            <span className="nav-dot" />
            Calendario de mantenimiento
          </a>
          <a className="nav-item">
            <span className="nav-dot" />
            Administración
          </a>
        </nav>
      </aside>

      <main className="main">
        {/* Header */}
        <header className="header">
          <h1>Tablero de Equipos</h1>

          <div className="header-right">
            <div className="search">
              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar equipos…"
                aria-label="Buscar equipos"
              />
              <svg
                viewBox="0 0 24 24"
                className="search-icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>

            <button className="icon-btn" aria-label="Usuario">
              <div className="user-circle" />
            </button>
          </div>
        </header>

        {/* KPI cards */}
        <section className="kpis">
          <KpiCard titulo="Equipos totales" valor={total} pista="Todos los equipos registrados" />
          <KpiCard titulo="En mantenimiento" valor={enMantenimiento} pista="Actualmente en mantenimiento" />
          <KpiCard titulo="Fuera de servicio" valor={fueraServicio} pista="Equipos que requieren atención" />
        </section>

        {/* Lista de equipos */}
        <section className="card">
          <div className="card-head">
            <div>
              <h2>Lista de equipos</h2>
              <p className="muted">Gestiona todos los equipos de la instalación</p>
            </div>
            <button className="primary" onClick={() => setMostrarAgregar(true)}>+ Agregar equipo</button>
          </div>

          <div className="table">
            <div className="thead">
              <div className="th th-name">Nombre</div>
              <div className="th">Ubicación</div>
              <div className="th">Estado</div>
              <div className="th">Últ. mantención</div>
              <div className="th">Próx. mantención</div>
            </div>

            <div className="tbody">
              {filtrados.map((e) => (
                <div className="tr" key={e.id}>
                  <div className="td td-name">
                    <div className="title">{e.nombre}</div>
                  </div>
                  <div className="td">{e.ubicacion}</div>
                  <div className="td"><BadgeEstado estado={e.estado} /></div>
                  <div className="td">{e.ultimaMantencion}</div>
                  <div className="td">{e.proximaMantencion}</div>
                </div>
              ))}
              {filtrados.length === 0 && <div className="empty">No se encontraron equipos.</div>}
            </div>
          </div>
        </section>

        {/* Modal Agregar Equipo */}
        {mostrarAgregar && (
          <div
            className="modal"
            onClick={() => setMostrarAgregar(false)}
          >
            <div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}        // 🔒 Evita que el click del fondo cierre/robe foco
              onMouseDown={(e) => e.stopPropagation()}    // 🔒 Evita conflictos de foco
            >
              <div className="modal-head">
                <h3>Agregar equipo</h3>
                <button className="icon-btn" onClick={() => setMostrarAgregar(false)} aria-label="Cerrar">✕</button>
              </div>

              <div className="form">
                <label>
                  <span>Nombre</span>
                  <input
                    autoFocus                                       // ✅ Foco inicial
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="Ej: HVAC System"
                  />
                </label>
                <label>
                  <span>Ubicación</span>
                  <input
                    value={form.ubicacion}
                    onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                    placeholder="Ej: Edificio Principal"
                  />
                </label>
                <label>
                  <span>Estado</span>
                  <select
                    value={form.estado}
                    onChange={(e) => setForm({ ...form, estado: e.target.value })}
                  >
                    <option value="operativo">operativo</option>
                    <option value="mantenimiento">mantenimiento</option>
                    <option value="fuera-de-servicio">fuera de servicio</option>
                  </select>
                </label>
                <div className="grid2">
                  <label>
                    <span>Última mantención</span>
                    <input
                      type="date"
                      value={form.ultimaMantencion}
                      onChange={(e) => setForm({ ...form, ultimaMantencion: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Próxima mantención</span>
                    <input
                      type="date"
                      value={form.proximaMantencion}
                      onChange={(e) => setForm({ ...form, proximaMantencion: e.target.value })}
                    />
                  </label>
                </div>
              </div>

              <div className="modal-foot">
                <button className="ghost" onClick={() => setMostrarAgregar(false)}>Cancelar</button>
                <button className="primary" onClick={agregarEquipo}>Agregar</button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ====== ESTILOS ====== */}
      <style jsx global>{`
        :root{
          --bg:#f6f7fb;
          --card:#ffffff;
          --line:#e8e9ee;
          --text:#0f172a;
          --muted:#667085;
          --primary:#111827;
          --radius:12px;
        }
        *{box-sizing:border-box}
        html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial}
        h1,h2,h3{margin:0}
        .muted{color:var(--muted);margin-top:4px;font-size:13px}

        .layout{display:grid;grid-template-columns:240px 1fr;min-height:100vh}
        .sidebar{border-right:1px solid var(--line);background:#fff;padding:16px}
        .brand{display:flex;align-items:center;gap:10px;padding:8px 10px;margin-bottom:12px}
        .brand-icon{width:28px;height:28px;border-radius:8px;background:#1e40af}
        .brand-name{font-weight:700}
        .nav{display:flex;flex-direction:column;gap:6px;margin-top:6px}
        .nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;color:#111;cursor:default}
        .nav-item.active, .nav-item:hover{background:#f2f4f8}
        .nav-dot{width:8px;height:8px;border-radius:999px;background:#64748b}

        .main{padding:24px 28px;max-width:1100px}
        .header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
        .header h1{font-size:24px;font-weight:800}
        .header-right{display:flex;align-items:center;gap:10px}
        .search{position:relative;width:360px}
        .search input{width:100%;padding:10px 36px 10px 12px;border:1px solid var(--line);border-radius:10px;background:#fff}
        .search-icon{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:#98a2b3}
        .icon-btn{width:36px;height:36px;border:1px solid var(--line);border-radius:10px;background:#fff;display:grid;place-items:center;cursor:pointer}
        .user-circle{width:18px;height:18px;border-radius:999px;background:#cbd5e1}

        .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px}
        .kpi{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
        .kpi-title{font-size:14px;color:#667085}
        .kpi-value{font-size:28px;font-weight:800;margin-top:6px}
        .kpi-hint{color:#98a2b3;font-size:12px;margin-top:6px}

        .card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
        .card-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
        .card h2{font-size:20px}
        .primary{background:var(--primary);color:#fff;border:none;padding:10px 14px;border-radius:10px;cursor:pointer}
        .ghost{background:#fff;border:1px solid var(--line);padding:10px 14px;border-radius:10px;cursor:pointer}

        .table{border:1px solid var(--line);border-radius:10px;overflow:hidden}
        .thead,.tr{display:grid;grid-template-columns:260px 1fr 180px 180px 180px}
        .thead{background:#f9fafb;color:#475467;font-weight:600;font-size:13px;border-bottom:1px solid var(--line)}
        .th,.td{padding:12px 14px;border-bottom:1px solid var(--line);display:flex;align-items:center}
        .th-name,.td-name{border-right:1px solid var(--line)}
        .td .title{font-weight:600}
        .tbody .tr:last-child .td{border-bottom:none}
        .empty{padding:16px;text-align:center;color:var(--muted)}

        .badge{padding:4px 10px;border-radius:999px;font-size:12px;border:1px solid var(--line);text-transform:capitalize;display:inline-block}
        .op{background:#ecfdf3;color:#027a48}
        .mt{background:#fff6e6;color:#7a4d00}
        .os{background:#ffe6e6;color:#b42318}

        /* Modal */
        .modal{position:fixed;inset:0;background:rgba(15,23,42,.35);display:grid;place-items:center;padding:16px;z-index:50}
        .modal-card{width:100%;max-width:720px;background:#fff;border-radius:16px;border:1px solid var(--line);overflow:hidden;pointer-events:auto}
        .modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--line)}
        .modal-foot{display:flex;justify-content:flex-end;gap:10px;padding:14px 16px;border-top:1px solid var(--line)}
        .form{display:grid;gap:10px;padding:16px}
        .form label{display:grid;gap:6px}
        .form input,.form select{padding:10px;border:1px solid var(--line);border-radius:10px;background:#fff}
        .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}

        @media (max-width: 1060px){
          .thead,.tr{grid-template-columns:220px 1fr 150px 150px 150px}
          .search{width:280px}
        }
        @media (max-width: 920px){
          .layout{grid-template-columns:1fr}
          .sidebar{position:sticky;top:0;z-index:2}
          .search{width:240px}
          .kpis{grid-template-columns:1fr}
          .thead,.tr{grid-template-columns:200px 1fr 140px 140px 140px}
        }
      `}</style>
    </div>
  );
}

/* ====== sub-componentes ====== */
function KpiCard({ titulo, valor, pista }) {
  return (
    <div className="kpi">
      <div className="kpi-title">{titulo}</div>
      <div className="kpi-value">{valor}</div>
      <div className="kpi-hint">{pista}</div>
    </div>
  );
}

function BadgeEstado({ estado }) {
  const cls =
    estado === "operativo" ? "badge op" :
    estado === "mantenimiento" ? "badge mt" : "badge os";
  return <span className={cls}>{estado.replace(/-/g, " ")}</span>;
}
