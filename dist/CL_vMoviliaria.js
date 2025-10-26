import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vMoviliaria extends Cl_vGeneral {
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
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get Factura() {
        return this.inFactura.value;
    }
    get TipoMadera() {
        return +this.inTipoMadera.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.lblTipo.innerHTML = nombreTipo;
        this.inFactura.value = "";
        this.inTipoMadera.value = "";
        this.inFactura.focus();
    }
}
