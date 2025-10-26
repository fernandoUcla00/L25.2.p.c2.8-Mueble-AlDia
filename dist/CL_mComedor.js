import CL_mMoviliario from "./CL_mMoviliario";
//Clase hija
export default class CL_mComedor extends CL_mMoviliario {
    constructor(factura, TipoMadera, cantidadSillas) {
        super(factura, TipoMadera);
        this.cantidadSillas = cantidadSillas;
    }
    set cantidadSillas(cantidadSillas) {
        this._cantidadSillas = cantidadSillas;
    }
    get cantidadSillas() {
        return this._cantidadSillas;
    }
    m3() {
        return 0.5 + (this.cantidadSillas * 0.1);
    }
    precioComedor() {
        return this.m3() * this.precioM3();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { cantidadSillas: this.cantidadSillas, tipo: "Comedor" });
    }
}
