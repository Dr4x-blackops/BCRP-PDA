const API_URL = "http://localhost:3000";

async function comprobarSesion() {
    const tablet = document.querySelector(".tablet");

    tablet.style.display = "none";

    try {
        const respuesta = await fetch(`${API_URL}/me`, {
            credentials: "include"
        });

        if (!respuesta.ok) {
            login.style.display = "flex";
            return;
        }

        const usuario = await respuesta.json();

        login.style.display = "none";
        tablet.style.display = "flex";

        const perfil = document.querySelector(".profile");

        perfil.innerHTML = `
            <div class="avatar">
                ${usuario.username.charAt(0).toUpperCase()}
            </div>
            <div>
                <strong>${usuario.username}</strong>
                <small>Usuario de Discord</small>
            </div>
        `;

    } catch (error) {
        login.style.display = "flex";
        console.error("Error comprobando sesión:", error);
    }
}

document.addEventListener("DOMContentLoaded", comprobarSesion);

const ciudadanos = [
  { nombre: "Carlos García", dni: "12345678A", estado: "Registrado" },
  { nombre: "Lucía Martínez", dni: "87654321B", estado: "Registrado" },
  { nombre: "David López", dni: "11223344C", estado: "Registrado" }
];

const vehiculos = [
  { matricula: "BCN123", modelo: "Sultan", propietario: "Carlos García" },
  { matricula: "BCN456", modelo: "Buffalo", propietario: "Lucía Martínez" }
];

const multas = [
  { concepto: "Exceso de velocidad", importe: "500 €" },
  { concepto: "Estacionamiento indebido", importe: "150 €" }
];

const expedientes = [
  { numero: "EXP-001", asunto: "Expediente de prueba", estado: "Abierto" }
];

const content = document.getElementById("page-content");
const title = document.getElementById("page-title");

function inicio() {
  content.innerHTML = `
    <div class="welcome">
      <small>BIENVENIDO AL SISTEMA</small>
      <h2>Barcelona City RP </h2>
      <p>Plataforma de gestión policial y consulta de información.</p>
    </div>

    <div class="stats">
      <div class="stat">
        <small>Ciudadanos de prueba</small>
        <h2>${ciudadanos.length}</h2>
      </div>
      <div class="stat">
        <small>Vehículos de prueba</small>
        <h2>${vehiculos.length}</h2>
      </div>
      <div class="stat">
        <small>Expedientes de prueba</small>
        <h2>${expedientes.length}</h2>
      </div>
    </div>

    <div class="panel">
      <h3>Estado de la plataforma</h3>
      <p class="muted">La interfaz BCRP PDA está funcionando correctamente.</p>
    </div>
  `;
}

function tabla(datos, columnas) {
  return `
    <div class="panel">
      <table>
        <thead>
          <tr>${columnas.map(c => `<th>${c.label}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${datos.map(item => `
            <tr>
              ${columnas.map(c => `<td>${item[c.key]}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
      ${datos.length === 0 ? '<p class="empty">No hay resultados.</p>' : ''}
    </div>
  `;
}

function mostrar(tipo) {
  const paginas = {
    departamentos: {
  titulo: "Departamentos",
  render: () => {
    const departamentos = [
      ["Policía", "Departamento de seguridad ciudadana."],
      ["Sheriff", "Departamento de seguridad del condado."],
      ["Bomberos", "Servicios de extinción y rescate."],
      ["EMS", "Servicios médicos de emergencia."],
      ["DOT", "Departamento de transporte."],
      ["Ciudadanos", "Registro de ciudadanos y civiles."]
    ];

    content.innerHTML = `
      <div class="welcome">
        <small>ORGANIZACIÓN OFICIAL</small>
        <h2>Departamentos BCRP</h2>
        <p>Gestión de todos los departamentos de la comunidad.</p>
      </div>

      <div class="department-grid">
        ${departamentos.map(d => `
          <div class="department-card">
            <h3>${d[0]}</h3>
            <p>${d[1]}</p>
          </div>
        `).join("")}
      </div>
    `;
    
        ;
        }
    },

   
    usuarios: {
        titulo: "Gestión de usuarios",
        render: () => {
            content.innerHTML = `
                <div class="panel">
                    <h2>Gestión de usuarios BCRP</h2>
                    <p>Registro de personal y departamentos.</p>

                    <form id="formUsuario">
                        <input id="nombreUsuario" type="text"
                            placeholder="Nombre de usuario" required>

                        <select id="departamentoUsuario" required>
                            <option value="">Selecciona departamento</option>
                            <option>Policía</option>
                            <option>Sheriff</option>
                            <option>Bomberos</option>
                            <option>EMS</option>
                            <option>DOT</option>
                            <option>Ciudadanos</option>
                        </select>

                        <input id="rangoUsuario" type="text"
                            placeholder="Rango" required>

                        <select id="estadoUsuario">
                            <option>Activo</option>
                            <option>Suspendido</option>
                        </select>

                        <button type="submit">Añadir usuario</button>
                    </form>

                    <h3>Personal registrado</h3>

                    <div style="overflow-x:auto">
                        <table>
                            <thead>
                                <tr>
                                    <th>Usuario</th>
                                    <th>Departamento</th>
                                    <th>Rango</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody id="listaUsuarios"></tbody>
                        </table>
                    </div>
                </div>
            `;

            const leerUsuarios = () => {
                try {
                    const datos = JSON.parse(
                        localStorage.getItem("bcrpUsuarios") || "[]"
                    );
                    return Array.isArray(datos) ? datos : [];
                } catch {
                    return [];
                }
            };

            const guardarUsuarios = (usuarios) => {
                localStorage.setItem(
                    "bcrpUsuarios",
                    JSON.stringify(usuarios)
                );
            };

            const lista = content.querySelector("#listaUsuarios");

            const actualizarLista = () => {
                lista.innerHTML = "";

                leerUsuarios().forEach(usuario => {
                    const fila = document.createElement("tr");

                    [
                        usuario.nombre,
                        usuario.departamento,
                        usuario.rango,
                        usuario.estado
                    ].forEach(dato => {
                        const celda = document.createElement("td");
                        celda.textContent = dato;
                        fila.appendChild(celda);
                    });

                    const celdaAccion = document.createElement("td");
                    const boton = document.createElement("button");

                    boton.textContent = "Eliminar";

                    boton.addEventListener("click", () => {
                        const restantes = leerUsuarios().filter(
                            u => u.id !== usuario.id
                        );

                        guardarUsuarios(restantes);
                        actualizarLista();
                    });

                    celdaAccion.appendChild(boton);
                    fila.appendChild(celdaAccion);
                    lista.appendChild(fila);
                });
            };

            content.querySelector("#formUsuario")
                .addEventListener("submit", (evento) => {
                    evento.preventDefault();

                    const usuarios = leerUsuarios();

                    usuarios.push({
                        id: Date.now(),
                        nombre: content.querySelector("#nombreUsuario").value.trim(),
                        departamento: content.querySelector("#departamentoUsuario").value,
                        rango: content.querySelector("#rangoUsuario").value.trim(),
                        estado: content.querySelector("#estadoUsuario").value
                    });

                    guardarUsuarios(usuarios);
                    evento.target.reset();
                    actualizarLista();
                });

            actualizarLista();
        }
    },


    inicio: {
      titulo: "Panel de inicio",
      render: inicio
    },
    ciudadanos: {
      titulo: "Base de ciudadanos",
      render: () => {
        content.innerHTML = `
          <div class="panel">
            <h3>Consulta de ciudadanos</h3>
            <input id="busqueda" class="search"
              placeholder="Buscar por nombre o DNI...">
            <div id="resultados"></div>
          </div>
        `;

        const buscar = () => {
          const texto = document.getElementById("busqueda").value.toLowerCase();
          const filtrados = ciudadanos.filter(c =>
            c.nombre.toLowerCase().includes(texto) ||
            c.dni.toLowerCase().includes(texto)
          );

          document.getElementById("resultados").innerHTML =
            tabla(filtrados, [
              { key: "nombre", label: "Nombre" },
              { key: "dni", label: "DNI" },
              { key: "estado", label: "Estado" }
            ]);
        };

        document.getElementById("busqueda").addEventListener("input", buscar);
        buscar();
      }
    },
    vehiculos: {
      titulo: "Registro de vehículos",
      render: () => {
        content.innerHTML = tabla(vehiculos, [
          { key: "matricula", label: "Matrícula" },
          { key: "modelo", label: "Modelo" },
          { key: "propietario", label: "Propietario" }
        ]);
      }
    },
    multas: {
      titulo: "Sistema de multas",
      render: () => {
        content.innerHTML = tabla(multas, [
          { key: "concepto", label: "Concepto" },
          { key: "importe", label: "Importe" }
        ]);
      }
    },
    expedientes: {
      titulo: "Expedientes policiales",
      render: () => {
        content.innerHTML = tabla(expedientes, [
          { key: "numero", label: "Número" },
          { key: "asunto", label: "Asunto" },
          { key: "estado", label: "Estado" }
        ]);
      }
    }
  };

  const pagina = paginas[tipo] || paginas.inicio;
  title.textContent = pagina.titulo;
  pagina.render();

  document.querySelectorAll(".nav").forEach(b => {
    b.classList.toggle("active", b.dataset.page === tipo);
  });
}

document.querySelectorAll(".nav").forEach(b => {
  b.addEventListener("click", () => mostrar(b.dataset.page));
});

mostrar("inicio");
// SISTEMA DE INICIO DE SESIÓN BCRP

const loginScreen = document.getElementById("login-screen");
const dashboard = document.getElementById("dashboard");
const loginButton = document.getElementById("discord-login");


async function comprobarSesion() {
    try {
        const respuesta = await fetch(`${API_URL}/me`, {
            credentials: "include"
        });

        if (!respuesta.ok) {
            throw new Error("No hay sesión");
        }

        const usuario = await respuesta.json();

        loginScreen.style.display = "none";
        dashboard.style.display = "flex";

        const perfil = document.querySelector(".profile");

        perfil.innerHTML = `
            <div class="avatar">
                ${usuario.username.charAt(0).toUpperCase()}
            </div>
            <div>
                <strong>${usuario.username}</strong>
                <small>Usuario de Discord</small>
                <button id="cerrar-sesion">Cerrar sesión</button>
            </div>
        `;

        document.getElementById("cerrar-sesion")
            .addEventListener("click", () => {
                window.location.href = `${API_URL}/logout`;
            });

    } catch (error) {
        dashboard.style.display = "none";
        loginScreen.style.display = "flex";
    }
}

loginButton.addEventListener("click", () => {
    window.location.href = `${API_URL}/auth/discord`;
});

comprobarSesion();
