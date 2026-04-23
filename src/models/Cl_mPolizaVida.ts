import Cl_mPoliza from "./Cl_mPoliza.js";
export default class Cl_mPolizaVida extends Cl_mPoliza {
    private _edadAsegurado: number = 0;
constructor({
    numeroPoliza, 
    montoAsegurar, 
    porcentajeCobertura, 
    edadAsegurado}: 
    { numeroPoliza: number; 
        montoAsegurar: number; 
        porcentajeCobertura: number; 
        edadAsegurado: number }) {
    super ({ numeroPoliza, montoAsegurar, porcentajeCobertura });
        this._edadAsegurado = edadAsegurado;
}

get edadAsegurado(): number {
    return this._edadAsegurado;
}
set edadAsegurado(value: number) {
    this._edadAsegurado = value;
}

get montoPagar(): number {
    if (this._edadAsegurado < 18) {
        return this.montoAsegurar * 0.05;
    } else {
        return this.montoAsegurar * 0.10;
    }
}

}