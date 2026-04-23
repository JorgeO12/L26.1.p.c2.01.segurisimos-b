export default class Cl_mEmpresa {
    _totalPolizas = 0;
    _totalMontoPagado = 0;
    procesarPoliza(poliza) {
        this._totalPolizas++;
        this._totalMontoPagado += poliza.montoPagar;
    }
    get promedioMontoPagado() {
        if (this._totalPolizas === 0)
            return 0;
        return this._totalMontoPagado / this._totalPolizas;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map