import { Item } from "./item.entyti";
export type estadoPedido = "pendiente" | "entregado" | "pagado";

export class Pedido {
  private items: Item[] = [];
  private estados: estadoPedido = "pendiente";

  constructor(public id: string, public cliente: string) {}

  agregar(item: Item) {
    if (this.estados !== "pendiente")
      throw new Error("no se puede agregar un item a un pedido ya procesado");

    if (item.cantidad <= 0 || item.precio <= 0) {
      throw new Error(
        " no puedes agragar un item sin una cantidad  o sin precio"
      );
    }

    return this.items.push(item);
  }


  eliminar(item : Item){
    if(this.estados !== 'pendiente'){
        throw new Error("no puedes eliminar un peiddo que no este pendiente");
    }
    const existe = this.items.some(i => i.nombre === item.nombre)
    if(!existe)throw new Error("no puedo eliminar un item que no existe");

    this.items = this.items.filter(itm => itm.nombre !== item.nombre);
    
  }

  

  pagar() {
  if (this.items.length === 0) {
    throw new Error("No se puede pagar un pedido sin items");
  }
  this.estados = "pagado";
}

  entregar() {
    if (this.estados !== "pagado")
      throw new Error("solo se puede entregar el pedido cuando esta pagado");

    this.estados = "entregado";
  }

  get estado() {
    return this.estados;
  }
  get item() {
    return this.items;
  }
}
