import CL_mMuebleria from "./CL_mMuebleria.js";
import CL_mComedor from "./CL_mComedor.js";
import CL_mMueble from "./CL_mMueble.js";
import CL_vMuebleria from "./CL_vMuebleria.js";
import { iComedor } from "./CL_vComedor.js";
import { iMueble } from "./CL_vMueble.js";
import CL_mMoviliario from "./CL_mMoviliario.js";

export default class CL_controlador {
  public modelo: CL_mMuebleria;
  public vista: CL_vMuebleria;

  constructor(modelo: CL_mMuebleria, vista: CL_vMuebleria) {
    this.modelo = modelo;
    this.vista = vista;
  }

  procesarComedor(data: iComedor) {
    const mComedor = new CL_mComedor(
      data.factura,
      data.TipoMadera,
      data.cantidadSillas
    );
    this.modelo.procesarMoviliaria(mComedor);
   this.reportarMoviliaria({ mMoviliaria: mComedor });
  }

  procesarMueble(data: iMueble) {
    const mMueble = new CL_mMueble(
      data.factura,
      data.TipoMadera,
      data.TipoTela
    );
    this.modelo.procesarMoviliaria(mMueble);
   this.reportarMoviliaria({ mMoviliaria: mMueble });
  }

  reportarMoviliaria({ mMoviliaria }: { mMoviliaria: CL_mMoviliario }) {
    this.vista.reportarMoviliaria({
      dataMoviliaria: mMoviliaria.toJSON(),
      montoTotalVendido: this.modelo.montoTotalVendido(),
      porcentajeComedoresVendidos: this.modelo.porcentajeComedoresVendidos(),
      mayorProductoVendido: "",
    });
    this.vista.show(); // Vuelve a la vista principal después de procesar
  }
}