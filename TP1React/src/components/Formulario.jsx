function Formulario() {
  return (
    <>
      <h2>CREAR MI CITA</h2>

      <form>
        <label>Nombre Mascota</label>
        <input type="text" placeholder="Nombre Mascota" />

        <label>Nombre Dueño</label>
        <input type="text" placeholder="Nombre dueño de la mascota" />

        <label>Fecha</label>
        <input type="date" />

        <label>Hora</label>
        <input type="time" />

        <label>Síntomas</label>
        <textarea></textarea>

        <button type="button">
          Agregar Cita
        </button>
      </form>
    </>
  );
}

export default Formulario;