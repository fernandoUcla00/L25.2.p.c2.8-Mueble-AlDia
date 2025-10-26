import Cl_vMoviliaria from "./CL_vMoviliaria.js";
export default class Cl_vComedor extends Cl_vMoviliaria {
    constructor() {
        super();
        this.divInCantidadSillas = this.crearHTMLElement({ elementName: "divInCantidadSillas" });
        this.inCantidadSillas = this.crearHTMLInputElement({ elementName: "inCantidadSillas" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarComedor",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarComedor({
                    factura: Number(this.Factura),
                    TipoMadera: this.TipoMadera,
                    cantidadSillas: this.CantidadSillas
                });
            },
        });
    }
    get CantidadSillas() {
        return +this.inCantidadSillas.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Comedor" });
        this.inCantidadSillas.value = "";
        this.divInCantidadSillas.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
