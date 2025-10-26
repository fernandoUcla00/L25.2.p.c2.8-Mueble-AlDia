import Cl_vMoviliaria from "./CL_vMoviliaria.js";
interface iMueble {
  factura: number;
  TipoMadera: number;
  TipoTela: number;

}
  
export default class CL_vMueble extends Cl_vMoviliaria {
  private divInTipoTela: HTMLElement;
  private inTipoTela: HTMLInputElement;
  private btAceptar: HTMLElement;
  constructor() {
    super();
    this.divInTipoTela = this.crearHTMLElement({ elementName: "divInTipoTela" });
    this.inTipoTela = this.crearHTMLInputElement({ elementName: "inTipoTela" });
    this.btAceptar = this.crearHTMLButtonElement({
      elementName: "btAceptarMueble",
      onclick: () => (this.controlador as any)?.procesarMoviliaria({
        factura: this.Factura,
        TipoMadera: this.TipoMadera,
        TipoTela: this.TipoTela
      }),
    });
  }
  get TipoTela(): number {
    return +this.inTipoTela.value;
  }
  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Mueble" });
    this.inTipoTela.value = "";
    this.divInTipoTela.hidden = ver === false;
    this.btAceptar.hidden = ver === false;
  }

  public crearHTMLElement(opts: { elementName: string }): HTMLElement {
    const el = document.createElement("div");
    el.id = opts.elementName;
    return el;
  }

  public crearHTMLInputElement(opts: { elementName: string }): HTMLInputElement {
    const input = document.createElement("input");
    input.id = opts.elementName;
    return input;
  }

  public crearHTMLButtonElement(opts: { elementName: string; onclick?: () => void }): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.id = opts.elementName;
    if (opts.onclick) btn.addEventListener("click", opts.onclick);
    return btn;
  }
}
export { iMueble };
