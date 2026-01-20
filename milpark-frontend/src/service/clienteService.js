const API_URL = 'http://localhost:8080/api/clientes';

export async function listarClientes() {
    const response = await fetch(API_URL);
    return await response.json();
}

export async function buscarCliente(id) {
    const response = await fetch(`${API_URL}/${id}`);
    return await response.json();
}

export async function guardarCliente(cliente) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cliente)
    });
    return response;
}

export async function eliminarCliente(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}
