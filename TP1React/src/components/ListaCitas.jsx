import Cita from "./Cita";

function ListaCitas({ citas }) {
  return (
    <>
      <h2>ADMINISTRA TUS CITAS</h2>

      {citas.map((cita, index) => (
        <Cita key={index} cita={cita} />
      ))}
    </>
  );
}

export default ListaCitas;