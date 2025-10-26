import CL_mComedor from "./CL_mComedor.js";
import CL_mMueble from "./CL_mMueble.js";
export default class CL_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarComedor(data) {
        const mComedor = new CL_mComedor(data.factura, data.TipoMadera, data.cantidadSillas);
        this.modelo.procesarMoviliaria(mComedor);
        this.reportarMoviliaria({ mMoviliaria: mComedor });
    }
    procesarMueble(data) {
        const mMueble = new CL_mMueble(data.factura, data.TipoMadera, data.TipoTela);
        this.modelo.procesarMoviliaria(mMueble);
        this.reportarMoviliaria({ mMoviliaria: mMueble });
    }
    reportarMoviliaria({ mMoviliaria }) {
        this.vista.reportarMoviliaria({
            dataMoviliaria: mMoviliaria.toJSON(),
            montoTotalVendido: this.modelo.montoTotalVendido(),
            porcentajeComedoresVendidos: this.modelo.porcentajeComedoresVendidos(),
            mayorProductoVendido: "",
        });
        this.vista.show(); // Vuelve a la vista principal después de procesar
    }
}
