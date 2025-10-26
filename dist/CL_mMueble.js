import CL_mMoviliario from "./CL_mMoviliario";
//Clase hija
export default class CL_mMueble extends CL_mMoviliario {
    constructor(factura, TipoMadera, TipoTela) {
        super(factura, TipoMadera);
        this.TipoTela = TipoTela;
    }
    set TipoTela(TipoTela) {
        this._TipoTela = TipoTela;
    }
    get TipoTela() {
        return this._TipoTela;
    }
    m3() {
        return 1;
    }
    incremento() {
        switch (this.TipoTela) {
            case 1:
                return this.precioM3() * 0.20;
            case 2:
                return this.precioM3() * 0.30;
            case 3:
                return this.precioM3() * 0.40;
            default:
                return 0;
        }
    }
    precioMueble() {
        return this.precioM3() + this.incremento();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { TipoTela: this.TipoTela, tipo: "Mueble" });
    }
}
