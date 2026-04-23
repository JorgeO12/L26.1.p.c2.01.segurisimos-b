export default class Cl_mPoliza {
    private _numeroPoliza: number = 0;
    private _montoAsegurar: number = 0;
    private _porcentajeCobertura: number = 0;
    constructor({ numeroPoliza, montoAsegurar, porcentajeCobertura }: { numeroPoliza: number; montoAsegurar: number; porcentajeCobertura: number }) {        
        this._numeroPoliza = numeroPoliza;
        this._montoAsegurar = montoAsegurar;
        this._porcentajeCobertura = porcentajeCobertura;
  
  }

  get numeroPoliza(): number {
    return this._numeroPoliza;
  }

  set numeroPoliza(value: number) {
    this._numeroPoliza = value; 
  }

    get montoAsegurar(): number {
        return this._montoAsegurar;
      }
    
      set montoAsegurar(value: number) {
        this._montoAsegurar = value; 
      }

        get porcentajeCobertura(): number {
            return this._porcentajeCobertura;
          }
        
          set porcentajeCobertura(value: number) {
            this._porcentajeCobertura = value; 
          }

    get montoCobertura(): number {
        return this._montoAsegurar * (this._porcentajeCobertura / 100);
    }

    get montoPagar(): number {
      return 0;
          
}
}