import { I_vPolizaVida } from "../interfaces/I_vPolizaVida.js";

export default class Cl_vPolizaVida implements I_vPolizaVida {
    vista: HTMLElement;
    inNumeroPoliza: HTMLInputElement;
    inMontoAsegurar: HTMLInputElement;
    inPorcentajeCobertura: HTMLInputElement;
    inEdadAsegurado: HTMLInputElement;
    lblMontoPagar: HTMLLabelElement;
    lblMontoCobertura: HTMLLabelElement;
    btnAceptar: HTMLButtonElement;
    btnCancelar: HTMLButtonElement;    
    constructor() {
        this.vista = document.getElementById("Vida_vista") as HTMLElement;
        this.inNumeroPoliza = document.getElementById("Vida_inNumeroPoliza") as HTMLInputElement;
        this.inMontoAsegurar = document.getElementById("Vida_inMontoAsegurar") as HTMLInputElement;
        this.inPorcentajeCobertura = document.getElementById("Vida_inPorcentajeCobertura") as HTMLInputElement;
        this.lblMontoPagar = document.getElementById("Vida_lblMontoPagar") as HTMLLabelElement;
        this.lblMontoCobertura = document.getElementById("Vida_lblMontoCobertura") as HTMLLabelElement;
        this.inEdadAsegurado = document.getElementById("Vida_inEdadAsegurado") as HTMLInputElement;
        this.btnAceptar = document.getElementById("Vida_btnAceptar") as HTMLButtonElement;
        this.btnCancelar = document.getElementById("Vida_btnCancelar") as HTMLButtonElement;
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
    get edadAsegurado(): number {
        return +this.inEdadAsegurado.value;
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