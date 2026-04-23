export default class Cl_vPolizaVehiculo {
    vista;
    inNumeroPoliza;
    inMontoAsegurar;
    inPorcentajeCobertura;
    inAñoVehiculo;
    lblMontoPagar;
    lblMontoCobertura;
    btnAceptar;
    btnCancelar;
    constructor() {
        this.vista = document.getElementById("Vehiculo_vista");
        this.inNumeroPoliza = document.getElementById("Vehiculo_inNumeroPoliza");
        this.inMontoAsegurar = document.getElementById("Vehiculo_inMontoAsegurar");
        this.lblMontoPagar = document.getElementById("Vehiculo_lblMontoPagar");
        this.lblMontoCobertura = document.getElementById("Vehiculo_lblMontoCobertura");
        this.inPorcentajeCobertura = document.getElementById("Vehiculo_inPorcentajeCobertura");
        this.inAñoVehiculo = document.getElementById("Vehiculo_inAñoVehiculo");
        this.btnAceptar = document.getElementById("Vehiculo_btnAceptar");
        this.btnCancelar = document.getElementById("Vehiculo_btnCancelar");
    }
    get numeroPoliza() {
        return +this.inNumeroPoliza.value;
    }
    get montoAsegurar() {
        return +this.inMontoAsegurar.value;
    }
    get porcentajeCobertura() {
        return +this.inPorcentajeCobertura.value;
    }
    get añoVehiculo() {
        return +this.inAñoVehiculo.value;
    }
    reportar({ montoPagar, montoCobertura }) {
        this.lblMontoPagar.innerText = montoPagar.toFixed(2);
        this.lblMontoCobertura.innerText = montoCobertura.toFixed(2);
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
    onAceptar(callback) {
        this.btnAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btnCancelar.onclick = callback;
    }
}
//# sourceMappingURL=Cl_vPolizaVehiculo.js.map