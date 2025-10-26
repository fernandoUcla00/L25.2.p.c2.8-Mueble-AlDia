import Cl_vMoviliaria from "./CL_vMoviliaria.js";
interface iComedor {
  factura: number;
  TipoMadera: number;
  cantidadSillas: number;
}

export default class Cl_vComedor extends Cl_vMoviliaria {
  private divInCantidadSillas: HTMLElement;
  private inCantidadSillas: HTMLInputElement;
  private btAceptar: HTMLElement;

  constructor() {
    super();
    this.divInCantidadSillas = this.crearHTMLElement({ elementName: "divInCantidadSillas" });
    this.inCantidadSillas = this.crearHTMLInputElement({ elementName: "inCantidadSillas" });
    this.btAceptar = this.crearHTMLButtonElement({
      elementName: "btAceptarComedor",
      onclick: () => this.controlador?.procesarComedor({
        factura: Number(this.Factura),
        TipoMadera: this.TipoMadera,
        cantidadSillas: this.CantidadSillas
      }),
    });
  }

  get CantidadSillas(): number {
    return +this.inCantidadSillas.value;
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Comedor" });
    this.inCantidadSillas.value = "";
    this.divInCantidadSillas.hidden = ver === false;
    this.btAceptar.hidden = ver === false;
  }
}
export { iComedor };