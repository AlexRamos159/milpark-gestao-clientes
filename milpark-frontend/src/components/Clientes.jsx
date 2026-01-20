import { useEffect, useState } from 'react';
import '../styles/clientes.css';
import {
    listarClientes,
    guardarCliente,
    eliminarCliente,
    buscarCliente,
} from '../service/clienteService';

const Clientes = () => {

    const [clientes, setClientes] = useState([]);
    const [clientesOriginal, setClientesOriginal] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [busquedaId, setBusquedaId] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [errores, setErrores] = useState({});

    const [form, setForm] = useState({
        idCliente: null,
        nombre: '',
        apellido: '',
        cpf: '',
        celular: ''
    });

    const cargarClientes = () => {
        listarClientes().then(data => {
            setClientes(data);
            setClientesOriginal(data);
            setMensaje('');
        });
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const nuevoCliente = () => {
        setForm({
            idCliente: null,
            nombre: '',
            apellido: '',
            cpf: '',
            celular: ''
        });
        setMostrarModal(true);
    };

    const editarCliente = async (id) => {
        const cliente = await buscarCliente(id);
        setForm(cliente);
        setMostrarModal(true);
    };

    const guardar = async (e) => {
        e.preventDefault();

        if (!validarFormulario()) return;

        const clienteEnviar = { ...form };

        if (!clienteEnviar.idCliente) {
            delete clienteEnviar.idCliente;
        }

        await guardarCliente(clienteEnviar);
        setMostrarModal(false);
        setErrores({});
        cargarClientes();
    };

    const cancelar = () => {
        setMostrarModal(false);
    };

    const eliminar = async (id) => {
        if (window.confirm('¿Eliminar cliente?')) {
            await eliminarCliente(id);
            cargarClientes();
        }
    };

    // BUSCAR POR ID
    const buscarPorId = async () => {
        if (!busquedaId) return;

        try {
            const cliente = await buscarCliente(busquedaId);

            if (cliente && cliente.idCliente) {
                setClientes([cliente]);
                setMensaje('');
            } else {
                setClientes([]);
                setMensaje('ID incorreto');
            }
        } catch {
            setClientes([]);
            setMensaje('ID incorreto');
        }
    };

    const limpiarBusqueda = () => {
        setBusquedaId('');
        setClientes(clientesOriginal);
        setMensaje('');
    };

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!form.nombre.trim()) {
            nuevosErrores.nombre = 'Nombre es obligatorio';
        }

        if (!form.cpf.trim()) {
            nuevosErrores.cpf = 'CPF es obligatorio';
        }

        if (!form.celular.trim()) {
            nuevosErrores.celular = 'Celular es obligatorio';
        }

        setErrores(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;
    };


    return (
        <div>
            <h2>MilPark - Gestão de Clientes</h2>

            {/* ACCIONES SUPERIORES */}
            <div className="top-actions" style={{ marginBottom: '10px' }}>
                <button className="nuevo" onClick={nuevoCliente}>+ Nuevo Cliente</button>

                <input
                    type="number"
                    placeholder="Buscar por ID"
                    value={busquedaId}
                    onChange={(e) => setBusquedaId(e.target.value)}
                    style={{ marginLeft: '10px' }}
                />

                <button onClick={buscarPorId}>🔍</button>
                <button onClick={limpiarBusqueda}>Limpiar</button>
            </div>

            {mensaje && <p style={{ color: 'red' }}>{mensaje}</p>}

            {/* TABLA */}
            <table border="1" cellPadding="8">
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>CPF</th>
                    <th>Celular</th>
                    <th>Acciones</th>
                </tr>
                </thead>
                <tbody>
                {clientes.map(c => (
                    <tr key={c.idCliente}>
                        <td>{c.idCliente}</td>
                        <td>{c.nombre}</td>
                        <td>{c.apellido}</td>
                        <td>{c.cpf}</td>
                        <td>{c.celular}</td>
                        <td>
                            <button className="editar" onClick={() => editarCliente(c.idCliente)}>Editar</button>
                            <button className="eliminar" onClick={() => eliminar(c.idCliente)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            {/* MODAL */}
            {mostrarModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>{form.idCliente ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>

                        <form onSubmit={guardar}>
                            <input name="nombre" placeholder="Nombre"
                                   value={form.nombre} onChange={handleChange} />
                            {errores.nombre && <div className="error">{errores.nombre}</div>}

                            <input name="apellido" placeholder="Apellido"
                                   value={form.apellido} onChange={handleChange} />

                            <input name="cpf" placeholder="CPF"
                                   value={form.cpf} onChange={handleChange} />
                            {errores.cpf && <div className="error">{errores.cpf}</div>}

                            <input name="celular" placeholder="Celular"
                                   value={form.celular} onChange={handleChange} />
                            {errores.celular && <div className="error">{errores.celular}</div>}

                            <br />
                            <button type="submit">Guardar</button>
                            <button type="button" className="cancelar" onClick={cancelar}>
                                Cancelar
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clientes;
