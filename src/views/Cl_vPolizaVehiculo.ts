import { I_vPolizaVehiculo } from "../interfaces/I_vPolizaVehiculo.js";

export default class Cl_vPolizaVehiculo implements I_vPolizaVehiculo {
    vista: HTMLElement;
    inNumeroPoliza: HTMLInputElement;
    inMontoAsegurar: HTMLInputElement;
    inPorcentajeCobertura: HTMLInputElement;
    inAñoVehiculo: HTMLInputElement;
    lblMontoPagar: HTMLLabelElement;
    lblMontoCobertura: HTMLLabelElement;
    btnAceptar: HTMLButtonElement;
    btnCancelar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("Vehiculo_vista") as HTMLElement;
        this.inNumeroPoliza = document.getElementById("Vehiculo_inNumeroPoliza") as HTMLInputElement;
        this.inMontoAsegurar = document.getElementById("Vehiculo_inMontoAsegurar") as HTMLInputElement;
        this.lblMontoPagar = document.getElementById("Vehiculo_lblMontoPagar") as HTMLLabelElement;
        this.lblMontoCobertura = document.getElementById("Vehiculo_lblMontoCobertura") as HTMLLabelElement;
        this.inPorcentajeCobertura = document.getElementById("Vehiculo_inPorcentajeCobertura") as HTMLInputElement;
        this.inAñoVehiculo = document.getElementById("Vehiculo_inAñoVehiculo") as HTMLInputElement;
        this.btnAceptar = document.getElementById("Vehiculo_btnAceptar") as HTMLButtonElement;
        this.btnCancelar = document.getElementById("Vehiculo_btnCancelar") as HTMLButtonElement;
    }

    get numeroPoliza(): number {
        return +this.inNumeroPoliza.value;
    }
    get montoAsegurar(): number {
        return +this.inMontoAsegurar.value;
    }
    get porcentajeCobertura(): number {
        return +this.inPorcentajeCobertura.value;
    }
    get añoVehiculo(): number {
        return +this.inAñoVehiculo.value;
    }
    reportar({ montoPagar, montoCobertura }: { montoPagar: number; montoCobertura: number }): void {
        this.lblMontoPagar.innerText = montoPagar.toFixed(2);
        this.lblMontoCobertura.innerText = montoCobertura.toFixed(2);
    }
    mostrar(): void {
        this.vista.hidden = false;
    }
    ocultar(): void {
        this.vista.hidden = true;
    }
    onAceptar(callback: () => void): void {
        this.btnAceptar.onclick = callback;
    }
    onCancelar(callback: () => void): void {
        this.btnCancelar.onclick = callback;
    }

}