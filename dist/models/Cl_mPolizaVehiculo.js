import Cl_mPoliza from "./Cl_mPoliza.js";
export default class Cl_mPolizaVehiculo extends Cl_mPoliza {
    _añoVehiculo = 0;
    constructor({ numeroPoliza, montoAsegurar, porcentajeCobertura, añoVehiculo }) {
        super({ numeroPoliza, montoAsegurar, porcentajeCobertura });
        this._añoVehiculo = añoVehiculo;
    }
    set añoVehiculo(value) {
        this._añoVehiculo = value;
    }
    get añoVehiculo() {
        return this._añoVehiculo;
    }
    get montoPagar() {
        if (this._añoVehiculo < 2000) {
            return this.montoAsegurar * 0.07;
        }
        else {
            return this.montoAsegurar * 0.12;
        }
    }
}
//# sourceMappingURL=Cl_mPolizaVehiculo.js.map