import Cl_mPoliza from "./Cl_mPoliza.js";

export default class Cl_mEmpresa {
    private _totalPolizas: number = 0;
    private _totalMontoPagado: number = 0;

    procesarPoliza(poliza: Cl_mPoliza): void { 
        this._totalPolizas++;
        this._totalMontoPagado += poliza.montoPagar; 
    }

    get promedioMontoPagado(): number {
        if (this._totalPolizas === 0) return 0;
        return this._totalMontoPagado / this._totalPolizas;
    }
}