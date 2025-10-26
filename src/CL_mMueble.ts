import CL_mMoviliario from "./CL_mMoviliario";
//Clase hija
export default class CL_mMueble extends CL_mMoviliario {
    private _TipoTela!: number;

    constructor(factura: number, TipoMadera: number, TipoTela: number) {
        super(factura, TipoMadera);
        this.TipoTela = TipoTela;
    }
    public set TipoTela(TipoTela: number) {
        this._TipoTela = TipoTela;
    }
    public get TipoTela(): number {
        return this._TipoTela;
    }
    m3(): number {
        return 1;
    }
    incremento(): number {
        switch (this.TipoTela) {
            case 1:
                return this.precioM3()*0.20;
            case 2:
                return this.precioM3()*0.30;
            case 3:
                return this.precioM3()*0.40;
            default:
                return 0;
        }
    }
    precioMueble(): number {
        return this.precioM3() + this.incremento();
    }

    toJSON() {
      return {
        ...super.toJSON(),
        TipoTela: this.TipoTela,
        tipo: "Mueble",
      };
    }
}
