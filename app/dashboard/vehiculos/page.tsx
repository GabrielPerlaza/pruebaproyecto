const vehiculos = [
  {
    marca: "Toyota",
    modelo: "Hilux",
    anio: 2022,
    placa: "ABC-123",
    tipo: "Camioneta",
    estado: "Disponible",
    kilometraje: "45.000 km",
  },
  {
    marca: "Chevrolet",
    modelo: "Spark",
    anio: 2021,
    placa: "XYZ-789",
    tipo: "Automóvil",
    estado: "En mantenimiento",
    kilometraje: "72.300 km",
  },
  {
    marca: "Kia",
    modelo: "Sportage",
    anio: 2023,
    placa: "PQR-456",
    tipo: "SUV",
    estado: "Disponible",
    kilometraje: "18.000 km",
  },
];

export default function Vehiculos() {
  return (
    <>
      <h1>Lista de Vehículos</h1>

      <table className="tabla">
        <thead>
          <tr>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Año</th>
            <th>Placa</th>
            <th>Tipo</th>
            <th>Estado</th>
            <th>Kilometraje</th>
          </tr>
        </thead>

        <tbody>
          {vehiculos.map((vehiculo, index) => (
            <tr key={index}>
              <td>{vehiculo.marca}</td>
              <td>{vehiculo.modelo}</td>
              <td>{vehiculo.anio}</td>
              <td>{vehiculo.placa}</td>
              <td>{vehiculo.tipo}</td>
              <td>{vehiculo.estado}</td>
              <td>{vehiculo.kilometraje}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}