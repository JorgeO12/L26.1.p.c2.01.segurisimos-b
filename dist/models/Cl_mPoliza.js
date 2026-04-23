export default class Cl_mPoliza {
    _numeroPoliza = 0;
    _montoAsegurar = 0;
    _porcentajeCobertura = 0;
    constructor({ numeroPoliza, montoAsegurar, porcentajeCobertura }) {
        this._numeroPoliza = numeroPoliza;
        this._montoAsegurar = montoAsegurar;
        this._porcentajeCobertura = porcentajeCobertura;
    }
    get numeroPoliza() {
        return this._numeroPoliza;
    }
    set numeroPoliza(value) {
        this._numeroPoliza = value;
    }
    get montoAsegurar() {
        return this._montoAsegurar;
    }
    set montoAsegurar(value) {
        this._montoAsegurar = value;
    }
    get porcentajeCobertura() {
        return this._porcentajeCobertura;
    }
    set porcentajeCobertura(value) {
        this._porcentajeCobertura = value;
    }
    get montoCobertura() {
        return this._montoAsegurar * (this._porcentajeCobertura / 100);
    }
    get montoPagar() {
        return 0;
    }
}
//# sourceMappingURL=Cl_mPoliza.js.map