import Sidebar from "../../components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="layout">
      <Sidebar />

       <main className="contenido">

        <div className="card">
          <h2>Usuarios</h2>
          <p>120</p>
        </div>

        <div className="card">
          <h2>Ventas</h2>
          <p>$3,500</p>
        </div>

        <div className="card">
          <h2>Pedidos</h2>
          <p>45</p>
        </div>



      </main>

      </div>
  );
}