export interface I_vPolizaVehiculo {
    get numeroPoliza(): number;
    get montoAsegurar(): number;
    get porcentajeCobertura(): number;
    get añoVehiculo(): number;
    reportar({ montoPagar, montoCobertura }: 
        { montoPagar: number; montoCobertura: number }): void;
    mostrar(): void;
    ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}