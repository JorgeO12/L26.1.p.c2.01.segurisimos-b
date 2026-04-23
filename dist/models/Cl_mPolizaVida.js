import Cl_mPoliza from "./Cl_mPoliza.js";
export default class Cl_mPolizaVida extends Cl_mPoliza {
    _edadAsegurado = 0;
    constructor({ numeroPoliza, montoAsegurar, porcentajeCobertura, edadAsegurado }) {
        super({ numeroPoliza, montoAsegurar, porcentajeCobertura });
        this._edadAsegurado = edadAsegurado;
    }
    get edadAsegurado() {
        return this._edadAsegurado;
    }
    set edadAsegurado(value) {
        this._edadAsegurado = value;
    }
    get montoPagar() {
        if (this._edadAsegurado < 18) {
            return this.montoAsegurar * 0.05;
        }
        else {
            return this.montoAsegurar * 0.10;
        }
    }
}
//# sourceMappingURL=Cl_mPolizaVida.js.map