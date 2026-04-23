import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresa implements I_vEmpresa {
    vista: HTMLElement;
    btNuevoVehiculo: HTMLButtonElement;
    onNuevaVida: HTMLButtonElement;
    lblPromedioMontoPagado: HTMLLabelElement;
    constructor() {
        this.vista = document.getElementById("Empresa_vista") as HTMLElement;
        this.btNuevoVehiculo = document.getElementById("Empresa_btNuevoVehiculo") as HTMLButtonElement;
        this.onNuevaVida = document.getElementById("Empresa_onNuevaVida") as HTMLButtonElement;
        this.lblPromedioMontoPagado = document.getElementById("Empresa_lblPromedioMontoPagado") as HTMLLabelElement;
        this.mostrar();
    }

    onPolizaVida(callback: () => void): void {
        this.onNuevaVida.onclick = callback;
    }
    onPolizaVehiculo(callback: () => void): void {
        this.btNuevoVehiculo.onclick = callback;
    }
    
    reportar({ promedioMontoPagado }: { promedioMontoPagado: number; }): void {
        this.lblPromedioMontoPagado.innerText = promedioMontoPagado.toFixed(2);
    
    }

    mostrar(): void {
        this.vista.hidden = false;
    }
    ocultar(): void {
        this.vista.hidden = true;
    }

}