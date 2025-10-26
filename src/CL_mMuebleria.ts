//clase Mayor
import CL_mMoviliario from "./CL_mMoviliario";
import CL_mMueble from "./CL_mMueble";
import CL_mComedor from "./CL_mComedor";

export default class CL_mMuebleria {
    public nombreProductoMasDinero: string;
    public contComedoresVendidos: number;
    public contTotalMueblesVendidos: number;
    public montoTotalVendidoMueble: number;
    public montoTotalVendidoComedor: number;

    constructor() {
        this.nombreProductoMasDinero = "";
        this.contComedoresVendidos = 0;
        this.contTotalMueblesVendidos = 0;
        this.montoTotalVendidoMueble = 0;
        this.montoTotalVendidoComedor = 0;
    }

    public procesarMoviliaria(mobiliario: CL_mMoviliario): void {
        if (mobiliario instanceof CL_mMueble) {
            this.montoTotalVendidoMueble += mobiliario.precioMueble();
            this.contTotalMueblesVendidos++;
        }
        else if (mobiliario instanceof CL_mComedor) {
            this.montoTotalVendidoComedor += mobiliario.precioComedor();
            this.contComedoresVendidos++;
        }



    }

    public montoTotalVendido(): number {
        return this.montoTotalVendidoMueble + this.montoTotalVendidoComedor;

    }
    public porcentajeComedoresVendidos(): number {
        return ((this.contComedoresVendidos + this.contTotalMueblesVendidos) / this.contComedoresVendidos) * 100;
    }

    public mayorProductoVendido(): string {
        return "";
    }
}