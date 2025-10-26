import CL_mMoviliario from "./CL_mMoviliario";
//Clase hija
export default class CL_mComedor extends CL_mMoviliario {
    private _cantidadSillas!: number;

    constructor(factura: number, TipoMadera: number, cantidadSillas: number) {
        super(factura, TipoMadera);
        this.cantidadSillas = cantidadSillas;
    }
    public set cantidadSillas(cantidadSillas: number) {
        this._cantidadSillas = cantidadSillas;
    }
    public get cantidadSillas(): number {   
        return this._cantidadSillas;
    }  

    m3(): number {
        return 0.5 + (this.cantidadSillas * 0.1);
    }

    precioComedor(): number {
        return this.m3() * this.precioM3();
    }

   
toJSON() {
    return {
        ...super.toJSON(),
    cantidadSillas: this.cantidadSillas,
    tipo: "Comedor",
    };
  }
}


  
