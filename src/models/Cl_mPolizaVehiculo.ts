import Cl_mPoliza from "./Cl_mPoliza.js";

export default class Cl_mPolizaVehiculo extends Cl_mPoliza {
    private _añoVehiculo: number = 0;
constructor({numeroPoliza, montoAsegurar, porcentajeCobertura, añoVehiculo}: 
    { numeroPoliza: number; montoAsegurar: number; porcentajeCobertura: number; añoVehiculo: number }) {
    super ({ numeroPoliza, montoAsegurar, porcentajeCobertura });
        this._añoVehiculo = añoVehiculo;
}

set añoVehiculo(value: number) {
    this._añoVehiculo = value;
}
get añoVehiculo(): number {
    return this._añoVehiculo;
}

get montoPagar(): number {
    if (this._añoVehiculo < 2000) {
        return this.montoAsegurar * 0.07;
    } else {
        return this.montoAsegurar * 0.12;
    }
}
}