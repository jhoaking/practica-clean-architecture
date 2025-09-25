import { Pedido } from "../../domain/entities/peiddo.entity";

export interface PedidoRepository {
  guardar(pedido: Pedido): Promise<void>;
  buscarPedidoPorId(id: string): Promise<Pedido | null>;
  mostrarPedidos(): Promise<Pedido[]>;
}
