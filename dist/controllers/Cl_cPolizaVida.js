import Cl_mPolizaVida from "../models/Cl_mPolizaVida.js";
export default class Cl_cPolizaVida {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarPolizaVida(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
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
//# sourceMappingURL=Cl_cPolizaVida.js.map