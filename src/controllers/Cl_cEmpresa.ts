import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";
import Cl_cPolizaVida from "./Cl_cPolizaVida.js";
import Cl_cPolizaVehiculo from "./Cl_cPolizaVehiculo.js";

export default class Cl_cEmpresa {
  private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
  private vEmpresa: I_vEmpresa;
  private cPolizaVida: Cl_cPolizaVida;
  private cPolizaVehiculo: Cl_cPolizaVehiculo;

  
  constructor(vistaEmpresa: I_vEmpresa, controladorPolizaVida: Cl_cPolizaVida, controladorPolizaVehiculo: Cl_cPolizaVehiculo) {
    this.vEmpresa = vistaEmpresa;
    this.cPolizaVida = controladorPolizaVida;
    this.cPolizaVehiculo = controladorPolizaVehiculo;

    this.vEmpresa.onPolizaVida(() => this.procesar1PolizaVida());
    this.vEmpresa.onPolizaVehiculo(() => this.procesar1PolizaVehiculo());
  }

  private procesar1PolizaVida() {
    this.cPolizaVida.solicitarPolizaVida((PolizaVida) => {
      if (PolizaVida !== null) {
        this.mEmpresa.procesarPoliza(PolizaVida);
        this.vEmpresa.reportar({ promedioMontoPagado: this.mEmpresa.promedioMontoPagado });
      }
    });
  }

  private procesar1PolizaVehiculo() {
    this.cPolizaVehiculo.solicitarPolizaVehiculo((PolizaVehiculo) => {
      if (PolizaVehiculo !== null) {
        this.mEmpresa.procesarPoliza(PolizaVehiculo);
        this.vEmpresa.reportar({ promedioMontoPagado: this.mEmpresa.promedioMontoPagado });
      }
    });
  }
}