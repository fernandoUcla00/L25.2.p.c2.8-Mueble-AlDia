import Cl_vMoviliaria from "./CL_vMoviliaria.js";
export default class CL_vMueble extends Cl_vMoviliaria {
    constructor() {
        super();
        this.divInTipoTela = this.crearHTMLElement({ elementName: "divInTipoTela" });
        this.inTipoTela = this.crearHTMLInputElement({ elementName: "inTipoTela" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarMueble",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarMoviliaria({
                    factura: this.Factura,
                    TipoMadera: this.TipoMadera,
                    TipoTela: this.TipoTela
                });
            },
        });
    }
    get TipoTela() {
        return +this.inTipoTela.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Mueble" });
        this.inTipoTela.value = "";
        this.divInTipoTela.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
    crearHTMLElement(opts) {
        const el = document.createElement("div");
        el.id = opts.elementName;
        return el;
    }
    crearHTMLInputElement(opts) {
        const input = document.createElement("input");
        input.id = opts.elementName;
        return input;
    }
    crearHTMLButtonElement(opts) {
        const btn = document.createElement("button");
        btn.id = opts.elementName;
        if (opts.onclick)
            btn.addEventListener("click", opts.onclick);
        return btn;
    }
}
