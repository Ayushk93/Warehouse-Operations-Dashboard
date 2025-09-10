"use client";

import React, { createContext, useContext } from 'react';
import { useShipments } from '../hooks/useShipments';
import type { Shipment } from '../types/shipments';

interface ShipmentsContextValue {
  shipments: Shipment[];
  statusCounts: Record<string, number>;
  loading: boolean;
  error: string | null;
}

const ShipmentsContext = createContext<ShipmentsContextValue | undefined>(undefined);

export const ShipmentsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { shipments, statusCounts, loading, error } = useShipments({ tickMs: 5000 });
  const value: ShipmentsContextValue = { shipments, statusCounts, loading, error };
  return <ShipmentsContext.Provider value={value}>{children}</ShipmentsContext.Provider>;
};

export function useShipmentsContext() {
  const ctx = useContext(ShipmentsContext);
  if (!ctx) throw new Error('useShipmentsContext must be used within ShipmentsProvider');
  return ctx;
}

export default ShipmentsContext;