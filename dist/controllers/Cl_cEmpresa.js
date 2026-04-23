import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cPolizaVida;
    cPolizaVehiculo;
    constructor(vistaEmpresa, controladorPolizaVida, controladorPolizaVehiculo) {
        this.vEmpresa = vistaEmpresa;
        this.cPolizaVida = controladorPolizaVida;
        this.cPolizaVehiculo = controladorPolizaVehiculo;
        this.vEmpresa.onPolizaVida(() => this.procesar1PolizaVida());
        this.vEmpresa.onPolizaVehiculo(() => this.procesar1PolizaVehiculo());
    }
    procesar1PolizaVida() {
        this.cPolizaVida.solicitarPolizaVida((PolizaVida) => {
            if (PolizaVida !== null) {
                this.mEmpresa.procesarPoliza(PolizaVida);
                this.vEmpresa.reportar({ promedioMontoPagado: this.mEmpresa.promedioMontoPagado });
            }
        });
    }
    procesar1PolizaVehiculo() {
        this.cPolizaVehiculo.solicitarPolizaVehiculo((PolizaVehiculo) => {
            if (PolizaVehiculo !== null) {
                this.mEmpresa.procesarPoliza(PolizaVehiculo);
                this.vEmpresa.reportar({ promedioMontoPagado: this.mEmpresa.promedioMontoPagado });
            }
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map