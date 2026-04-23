export default class Cl_vEmpresa {
    vista;
    btNuevoVehiculo;
    onNuevaVida;
    lblPromedioMontoPagado;
    constructor() {
        this.vista = document.getElementById("Empresa_vista");
        this.btNuevoVehiculo = document.getElementById("Empresa_btNuevoVehiculo");
        this.onNuevaVida = document.getElementById("Empresa_onNuevaVida");
        this.lblPromedioMontoPagado = document.getElementById("Empresa_lblPromedioMontoPagado");
        this.mostrar();
    }
    onPolizaVida(callback) {
        this.onNuevaVida.onclick = callback;
    }
    onPolizaVehiculo(callback) {
        this.btNuevoVehiculo.onclick = callback;
    }
    reportar({ promedioMontoPagado }) {
        this.lblPromedioMontoPagado.innerText = promedioMontoPagado.toFixed(2);
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map