import Cl_mPolizaVehiculo from "../models/Cl_mPolizaVehiculo.js";
export default class Cl_cPolizaVehiculo {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarPolizaVehiculo(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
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
//# sourceMappingURL=Cl_cPolizaVehiculo.js.map