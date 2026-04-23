import { I_vPolizaVida } from "../interfaces/I_vPolizaVida.js";
import Cl_mPolizaVida from "../models/Cl_mPolizaVida.js";

export default class Cl_cPolizaVida {
  private vista: I_vPolizaVida;
  private callback!: (PolizaVida: Cl_mPolizaVida | null) => void;
  constructor(vista: I_vPolizaVida) {
    this.vista = vista;
    
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  
  solicitarPolizaVida(callback: (PolizaVida: Cl_mPolizaVida | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
private btAceptarOnClick() {
   
    let poliza = new Cl_mPolizaVida({
        numeroPoliza: this.vista.numeroPoliza,
        montoAsegurar: this.vista.montoAsegurar,
        porcentajeCobertura: this.vista.porcentajeCobertura,
        edadAsegurado: this.vista.edadAsegurado,
    });

   
    this.vista.reportar({ 
        montoPagar: poliza.montoPagar, 
        montoCobertura: poliza.montoCobertura 
    });

   
    this.callback(poliza);
}
}