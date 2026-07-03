import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  const [formulario, setFormulario] = useState({
    id: "",
    nombre: "",
    apePaterno: "",
    apeMaterno: "",
    user: "",
    password: "",
    estado: "activo",
  });

  const cargarUsuarios = () => {
    fetch("http://192.168.1.61:8081/usuarios.php")
      .then((respuesta) => respuesta.json())
      .then((datos) => setUsuarios(datos));
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cambiarDato = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const guardarUsuario = (e) => {
    e.preventDefault();

    let metodo = "POST";

    if (formulario.id !== "") {
      metodo = "PUT";
    }

    fetch("http://192.168.1.61:8081/usuarios.php", {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formulario),
    })
      .then((respuesta) => respuesta.json())
      .then(() => {
        cargarUsuarios();

        setFormulario({
          id: "",
          nombre: "",
          apePaterno: "",
          apeMaterno: "",
          user: "",
          password: "",
          estado: "activo",
        });
      });
  };

  const editarUsuario = (usuario) => {
    setFormulario(usuario);
  };

  const eliminarUsuario = (id) => {
    const confirmar = confirm("¿Deseas eliminar este usuario?");

    if (confirmar) {
      fetch("http://192.168.1.61:8081/usuarios.php", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: id }),
      })
        .then((respuesta) => respuesta.json())
        .then(() => {
          cargarUsuarios();
        });
    }
  };

  const cancelar = () => {
    setFormulario({
      id: "",
      nombre: "",
      apePaterno: "",
      apeMaterno: "",
      user: "",
      password: "",
      estado: "activo",
    });
  };

  return (
    <div>
      <h1>Sistema de Usuarios</h1>

      <h2>{formulario.id === "" ? "Registrar usuario" : "Actualizar usuario"}</h2>

      <form onSubmit={guardarUsuario}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formulario.nombre}
          onChange={cambiarDato}
          required
        />

        <input
          type="text"
          name="apePaterno"
          placeholder="Apellido paterno"
          value={formulario.apePaterno}
          onChange={cambiarDato}
          required
        />

        <input
          type="text"
          name="apeMaterno"
          placeholder="Apellido materno"
          value={formulario.apeMaterno}
          onChange={cambiarDato}
          required
        />

        <input
          type="text"
          name="user"
          placeholder="Usuario"
          value={formulario.user}
          onChange={cambiarDato}
          required
        />

        <input
          type="text"
          name="password"
          placeholder="Password"
          value={formulario.password}
          onChange={cambiarDato}
          required
        />

        <select name="estado" value={formulario.estado} onChange={cambiarDato}>
          <option value="activo">activo</option>
          <option value="inactivo">inactivo</option>
        </select>

        <button type="submit">
          {formulario.id === "" ? "Guardar" : "Actualizar"}
        </button>

        {formulario.id !== "" && (
          <button type="button" onClick={cancelar}>
            Cancelar
          </button>
        )}
      </form>

      <h2>Lista de usuarios</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido Paterno</th>
            <th>Apellido Materno</th>
            <th>Usuario</th>
            <th>Password</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nombre}</td>
              <td>{usuario.apePaterno}</td>
              <td>{usuario.apeMaterno}</td>
              <td>{usuario.user}</td>
              <td>{usuario.password}</td>
              <td>{usuario.estado}</td>
              <td>
                <button onClick={() => editarUsuario(usuario)}>Editar</button>
                <button onClick={() => eliminarUsuario(usuario.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;