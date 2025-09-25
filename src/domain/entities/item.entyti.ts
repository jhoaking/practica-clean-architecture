export class Item {
  constructor(
    public nombre: string,
    public precio: number,
    public cantidad: number
  ) {}

 

  get subTotal() {
    return this.precio * this.cantidad;
  }
}
