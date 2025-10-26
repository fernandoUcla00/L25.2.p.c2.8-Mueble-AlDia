/**
 * 8.	MUEBLE-ALDÍA
En una mueblería se especializan en mobiliarios hechos con maderas de cedro o de pino (1=Cedro, 2=Pino),
teniendo una base de cálculo por cada metro cúbico (m3) de $500 el cedro y $300 el pino. Tienen dos mobiliarios principales: 1=juego de comedor y 2=juego de muebles.
un juego de comedor se vende con una mesa (que tiene 0,5 m3) y la cantidad de sillas que desee el cliente, y se sabe que cada silla tiene 0,1 m3. El juego de muebles tiene fijo 1 m3,
pero dependiendo del tipo de tela con que se forran (1=lona, 2=gamuza, 3=terciopelo) se le incrementa al precio un 20%, 30% ó 40% respectivamente. Se requiere un programa que procese múltiples mobiliarios,
donde cada mobiliario tienen asociado un número de factura. Mostrar por cada mobiliario: el precio del mismo y por la Mueblería: a) El nombre del producto que proporciona más dinero a la mueblería (“muebles”, “comedores” o “por igual”),
b) Porcentaje de Comedores vendidos y c) Monto Total Vendido.

 */
import CL_mMuebleria from "./CL_mMuebleria.js";
import CL_controlador from "./CL_controlador.js";
import CL_vMoviliaria from "./CL_vMuebleria.js";
import { Comedor, Mueble } from "./_data.js";
export default class CL_index {
    constructor() {
        // 1. Instanciar la Vista Principal
        const vista = new CL_vMoviliaria();
        // 2. Instanciar el Modelo Principal (Muebleria)
        const modelo = new CL_mMuebleria();
        // 3. Instanciar el Controlador, pasándole el Modelo y la Vista
        this.controlador = new CL_controlador(modelo, vista);
        // 4. Asignar el controlador a la vista para la comunicación
        vista.controlador = this.controlador;
        // Cargar los datos de prueba iniciales
        this.iniciarData();
    }
    iniciarData() {
        this.controlador.procesarComedor(Comedor[0]);
        this.controlador.procesarComedor(Comedor[1]);
        this.controlador.procesarComedor(Comedor[2]);
        this.controlador.procesarComedor(Comedor[3]);
        this.controlador.procesarMueble(Mueble[0]);
        this.controlador.procesarMueble(Mueble[1]);
        this.controlador.procesarMueble(Mueble[2]);
        this.controlador.procesarMueble(Mueble[3]);
    }
}
