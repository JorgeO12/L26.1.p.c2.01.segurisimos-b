export interface I_vEmpresa {
   onPolizaVida(callback: () => void): void;
  onPolizaVehiculo(callback: () => void): void;
  reportar({ promedioMontoPagado }: { promedioMontoPagado: number }): void;
}
