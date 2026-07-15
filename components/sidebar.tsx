"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="sidebar">
      <h2>Mi Sistema</h2>
     
      <nav>
        <ul>
          <li className={pathname === "/dashboard" ? "activo" : ""}>
            <Link href="/dashboard">
              Dashboard
            </Link>
          </li>

          <li className={pathname === "/dashboard/vehiculos" ? "activo" : ""}>
            <Link href="/dashboard/vehiculos">
              Vehículos
            </Link>
          </li>
        </ul>
      </nav>
      <footer>
        <button onClick={() => router.push("/")}>
          Cerrar sesión
        </button>
      </footer>
    </aside>
  );

}