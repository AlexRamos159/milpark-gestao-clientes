package mp.milpark.controlador;

import mp.milpark.modelo.Cliente;
import mp.milpark.servicio.IClienteServicio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "http://localhost:5173")
public class ClienteControlador {

    @Autowired
    private IClienteServicio clienteServicio;

    // Listar Clientes
    @GetMapping
    public List<Cliente> listarClientes() {
        return clienteServicio.listarClientes();
    }

    // Buscar por id
    @GetMapping("/{id}")
    public Cliente buscarCliente(@PathVariable Integer id) {
        return clienteServicio.buscarClientePorId(id);
    }

    // Guardar Cliente
    @PostMapping
    public void guardarCliente(@RequestBody Cliente cliente) {
        clienteServicio.guardarCliente(cliente);
    }

    // Eliminar Cliente
    @DeleteMapping("/{id}")
    public void eliminarCliente(@PathVariable Integer id) {
        Cliente cliente = clienteServicio.buscarClientePorId(id);
        if (cliente != null) {
            clienteServicio.eliminarCliente(cliente);
        }
    }
}
