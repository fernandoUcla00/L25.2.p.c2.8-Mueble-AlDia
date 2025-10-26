import Cl_vComedor from "./CL_vComedor.js";
import Cl_vMueble from "./CL_vMueble.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_controlador from "./CL_controlador.js";

interface iMoviliaria {
  factura: number;
    TipoMadera: number;
 TipoTela?: number;
  cantidadSillas?: number;
  precioM3?: number;
  m3?: number;
  incremento?: number;
  precioComedor?: number;
    precioMueble?: number;


}

export default class CL_vMuebleria extends Cl_vGeneral {
  private _vComedor: Cl_vComedor;
  private _vMueble: Cl_vMueble;
  private dataMoviliaria: HTMLElement;
  private lblMontoTotalVendido: HTMLElement;
  private lblPorcentajeComedoresVendido: HTMLElement;
  private lblMayorProductoVendido: HTMLElement;
  private btAgregarComedor: HTMLElement;
  private btAgregarMueble: HTMLElement;

  constructor() {
    super({ formName: "mainForm" });
    this._vComedor = new Cl_vComedor();
    this._vMueble = new Cl_vMueble();
    this.dataMoviliaria = this.crearHTMLElement({ elementName: "dataMoviliaria" });
    this.lblMontoTotalVendido = this.crearHTMLElement({ elementName: "lblMontoTotalVendido" });
    this.lblPorcentajeComedoresVendido = this.crearHTMLElement({
      elementName: "lblPorcentajeComedoresVendido",
    });
    this.lblMayorProductoVendido = this.crearHTMLElement({ elementName: "lblMayorProductoVendido" });

    this.btAgregarComedor = this.crearHTMLButtonElement({
      elementName: "btAgregarComedor",
      onclick: () => {
        this.show({ ver: false });
        this.vComedor.show();
      },
    });
    this.btAgregarMueble = this.crearHTMLButtonElement({
      elementName: "btAgregarMueble",
      onclick: () => {
        this.show({ ver: false });
        this.vMueble.show();
      },
    });

    this.dataMoviliaria.innerHTML = "";
    this.vComedor.show({ ver: false });
    this.vMueble.show({ ver: false });
  }

  set controlador(controlador: Cl_controlador) {
    super.controlador = controlador;
    this.vComedor.controlador = controlador;
    this.vMueble.controlador = controlador;
  }

  get vComedor() {
    return this._vComedor;
  }
  get vMueble() {
    return this._vMueble;
  }

  reportarMoviliaria({
    dataMoviliaria,
    montoTotalVendido,
    porcentajeComedoresVendidos,
    mayorProductoVendido,

  }: {
    dataMoviliaria: iMoviliaria;
    montoTotalVendido: number;
    porcentajeComedoresVendidos: number;
    mayorProductoVendido: string;

  }): void {
    this.dataMoviliaria.innerHTML += `
      <tr>
        <td class="colString">${dataMoviliaria.factura}</td>
        <td class="colString">${dataMoviliaria.TipoMadera}</td>
        <td class="colNumber">${dataMoviliaria.cantidadSillas}</td>
        <td class="colNumber">${dataMoviliaria.TipoTela}</td>
        <td class="colNumber">${dataMoviliaria.precioM3 ? dataMoviliaria.precioM3 : "--"}</td>
        <td class="colNumber">${dataMoviliaria.m3? dataMoviliaria.m3 : "--"}</td>
        <td class="colNumber">${dataMoviliaria.incremento?.toFixed(2)}</td>
        <td class="colNumber">${dataMoviliaria.precioComedor?.toFixed(2)}</td>
        <td class="colNumber">${dataMoviliaria.precioMueble?.toFixed(2)}</td>
      </tr>
    `;
    this.lblMontoTotalVendido.innerHTML = montoTotalVendido.toFixed(2);
    this.lblPorcentajeComedoresVendido.innerHTML = porcentajeComedoresVendidos.toFixed(2);
    this.lblMayorProductoVendido.innerHTML = mayorProductoVendido;

  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {
      this.vComedor.show({ ver: false });
      this.vMueble.show({ ver: false });
    }
  }
}
