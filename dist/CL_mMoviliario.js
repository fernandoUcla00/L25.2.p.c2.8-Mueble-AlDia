//Clase padre
export default class CL_mMoviliario {
    constructor(factura, TipoMadera) {
        this.factura = factura;
        this._TipoMadera = TipoMadera;
    }
    set factura(factura) {
        this._factura = factura;
    }
    get factura() {
        return this._factura;
    }
    set TipoMadera(TipoMadera) {
        this._TipoMadera = TipoMadera;
    }
    get TipoMadera() {
        return this._TipoMadera;
    }
    precioM3() {
        switch (this.TipoMadera) {
            case 1:
                return 500;
            case 2:
                return 300;
            default:
                return 0;
        }
    }
    toJSON() {
        // Return a plain object representation of the instance
        return Object.assign({}, this);
    }
}
