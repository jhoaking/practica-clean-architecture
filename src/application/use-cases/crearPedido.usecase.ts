import { PedidoRepository } from "../interfaces/peiddo.interface";

export class PedidoUseCase {
  constructor(private readonly pedidoRepository: PedidoRepository) {}

  async ejecutar(pedidoId: string) {
    const pedido = await this.pedidoRepository.buscarPedidoPorId(pedidoId);
    if (!pedido) throw new Error("peiddo no encontrado");
    pedido.pagar();

    await this.pedidoRepository.guardar(pedido);
  }
}
