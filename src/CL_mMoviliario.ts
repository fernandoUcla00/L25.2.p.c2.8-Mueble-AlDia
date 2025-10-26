//Clase padre
export default class CL_mMoviliario {
    private _factura!: number;
    private _TipoMadera!: number;

    constructor(factura: number, TipoMadera: number) {
        this.factura = factura;
        this._TipoMadera = TipoMadera;
    }
    public set factura(factura: number) {
        this._factura = factura;
    }
    public get factura(): number {
        return this._factura;
    }
    public set TipoMadera(TipoMadera: number) {
        this._TipoMadera = TipoMadera;
    }
    public get TipoMadera(): number {
        return this._TipoMadera;
    }

    precioM3(): number {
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
    return { ...this };
  }
}