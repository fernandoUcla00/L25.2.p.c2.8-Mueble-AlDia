import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vMoviliaria extends Cl_vGeneral {
  private inFactura: HTMLInputElement;
  private inTipoMadera: HTMLInputElement;
  private lblTipo: HTMLElement;
  private btCancelar: HTMLButtonElement;

  constructor() {
    super({ formName: "MoviliariaForm" });
    this.lblTipo = this.crearHTMLElement({ elementName: "lblTipo" });
    this.inFactura = this.crearHTMLInputElement({ elementName: "inFactura" });
    this.inTipoMadera = this.crearHTMLInputElement({
      elementName: "inTipoMadera",
    });
    this.btCancelar = this.crearHTMLButtonElement({
      elementName: "btCancelar",
      onclick: () => {
        this.show({ ver: false });
        this.controlador?.vista.show();
      },
    });
  }

  get Factura(): string {
    return this.inFactura.value;
  }
  get TipoMadera(): number {
    return +this.inTipoMadera.value;
  }
  show({
    ver = true,
    nombreTipo = "",
  }: {
    ver?: boolean;
    nombreTipo?: string;
  }): void {
    super.show({ ver });
    this.lblTipo.innerHTML = nombreTipo;
    this.inFactura.value = "";
    this.inTipoMadera.value = "";
    this.inFactura.focus();
  }
}