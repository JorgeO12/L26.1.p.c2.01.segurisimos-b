import { I_vPolizaVehiculo } from "../interfaces/I_vPolizaVehiculo.js";
import Cl_mPolizaVehiculo from "../models/Cl_mPolizaVehiculo.js";

export default class Cl_cPolizaVehiculo {
  private vista: I_vPolizaVehiculo;
  private callback!: (PolizaVehiculo: Cl_mPolizaVehiculo | null) => void;
  constructor(vista: I_vPolizaVehiculo) {
    this.vista = vista;
    
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  
  solicitarPolizaVehiculo(callback: (PolizaVehiculo: Cl_mPolizaVehiculo | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
private btAceptarOnClick() {
   
    let poliza = new Cl_mPolizaVehiculo({
        numeroPoliza: this.vista.numeroPoliza,
        montoAsegurar: this.vista.montoAsegurar,
        porcentajeCobertura: this.vista.porcentajeCobertura,
        añoVehiculo: this.vista.añoVehiculo,
    });

   
    this.vista.reportar({ 
        montoPagar: poliza.montoPagar, 
        montoCobertura: poliza.montoCobertura 
    });

   
    this.callback(poliza);
}
}