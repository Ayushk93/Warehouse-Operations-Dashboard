export interface Shipment {
  shipmentId: string;
  status: ShipmentStatus;
  location: string;
}

export type ShipmentStatus = "In Transit" | "Delivered" | "Pending";

export const ALL_STATUSES: ShipmentStatus[] = [
  "In Transit",
  "Delivered",
  "Pending",
];

export function statusLabel(status: ShipmentStatus) {
  return status;
}

export const STATUS_COLORS: Record<ShipmentStatus, string> = {
  'In Transit': '#36A2EB',
  'Delivered': '#4BC0C0',
  'Pending': '#FFCE56',
};