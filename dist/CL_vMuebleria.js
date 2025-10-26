import Cl_vComedor from "./CL_vComedor.js";
import Cl_vMueble from "./CL_vMueble.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
export default class CL_vMuebleria extends Cl_vGeneral {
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
    set controlador(controlador) {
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
    reportarMoviliaria({ dataMoviliaria, montoTotalVendido, porcentajeComedoresVendidos, mayorProductoVendido, }) {
        var _a, _b, _c;
        this.dataMoviliaria.innerHTML += `
      <tr>
        <td class="colString">${dataMoviliaria.factura}</td>
        <td class="colString">${dataMoviliaria.TipoMadera}</td>
        <td class="colNumber">${dataMoviliaria.cantidadSillas}</td>
        <td class="colNumber">${dataMoviliaria.TipoTela}</td>
        <td class="colNumber">${dataMoviliaria.precioM3 ? dataMoviliaria.precioM3 : "--"}</td>
        <td class="colNumber">${dataMoviliaria.m3 ? dataMoviliaria.m3 : "--"}</td>
        <td class="colNumber">${(_a = dataMoviliaria.incremento) === null || _a === void 0 ? void 0 : _a.toFixed(2)}</td>
        <td class="colNumber">${(_b = dataMoviliaria.precioComedor) === null || _b === void 0 ? void 0 : _b.toFixed(2)}</td>
        <td class="colNumber">${(_c = dataMoviliaria.precioMueble) === null || _c === void 0 ? void 0 : _c.toFixed(2)}</td>
      </tr>
    `;
        this.lblMontoTotalVendido.innerHTML = montoTotalVendido.toFixed(2);
        this.lblPorcentajeComedoresVendido.innerHTML = porcentajeComedoresVendidos.toFixed(2);
        this.lblMayorProductoVendido.innerHTML = mayorProductoVendido;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver });
        if (ver) {
            this.vComedor.show({ ver: false });
            this.vMueble.show({ ver: false });
        }
    }
}
