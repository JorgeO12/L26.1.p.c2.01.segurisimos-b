export default class Cl_vPolizaVida {
    vista;
    inNumeroPoliza;
    inMontoAsegurar;
    inPorcentajeCobertura;
    inEdadAsegurado;
    lblMontoPagar;
    lblMontoCobertura;
    btnAceptar;
    btnCancelar;
    constructor() {
        this.vista = document.getElementById("Vida_vista");
        this.inNumeroPoliza = document.getElementById("Vida_inNumeroPoliza");
        this.inMontoAsegurar = document.getElementById("Vida_inMontoAsegurar");
        this.inPorcentajeCobertura = document.getElementById("Vida_inPorcentajeCobertura");
        this.lblMontoPagar = document.getElementById("Vida_lblMontoPagar");
        this.lblMontoCobertura = document.getElementById("Vida_lblMontoCobertura");
        this.inEdadAsegurado = document.getElementById("Vida_inEdadAsegurado");
        this.btnAceptar = document.getElementById("Vida_btnAceptar");
        this.btnCancelar = document.getElementById("Vida_btnCancelar");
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
    get edadAsegurado() {
        return +this.inEdadAsegurado.value;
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
//# sourceMappingURL=Cl_vPolizaVida.js.map