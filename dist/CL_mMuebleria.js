import CL_mMueble from "./CL_mMueble";
import CL_mComedor from "./CL_mComedor";
export default class CL_mMuebleria {
    constructor() {
        this.nombreProductoMasDinero = "";
        this.contComedoresVendidos = 0;
        this.contTotalMueblesVendidos = 0;
        this.montoTotalVendidoMueble = 0;
        this.montoTotalVendidoComedor = 0;
    }
    procesarMoviliaria(mobiliario) {
        if (mobiliario instanceof CL_mMueble) {
            this.montoTotalVendidoMueble += mobiliario.precioMueble();
            this.contTotalMueblesVendidos++;
        }
        else if (mobiliario instanceof CL_mComedor) {
            this.montoTotalVendidoComedor += mobiliario.precioComedor();
            this.contComedoresVendidos++;
        }
    }
    montoTotalVendido() {
        return this.montoTotalVendidoMueble + this.montoTotalVendidoComedor;
    }
    porcentajeComedoresVendidos() {
        return ((this.contComedoresVendidos + this.contTotalMueblesVendidos) / this.contComedoresVendidos) * 100;
    }
    mayorProductoVendido() {
        return "";
    }
}
