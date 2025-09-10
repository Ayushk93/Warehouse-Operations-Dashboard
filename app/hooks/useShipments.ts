"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import type { Shipment } from "../types/shipments";

interface UseShipmentsOptions {
  // interval to perform mock mutation
  tickMs?: number;
  // initial fetch delay / simulation
  initialDelayMs?: number;
}

const STATUSES = ["In Transit", "Delivered", "Pending"] as const;

export function useShipments({ tickMs = 5000, initialDelayMs = 300 }: UseShipmentsOptions = {}) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  // Simulate initial load (like first API call)
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        await new Promise(r => setTimeout(r, initialDelayMs));
        const token = typeof window !== 'undefined' ? localStorage.getItem('jwt') : null;
        if (!token) throw new Error('Unauthorized');
        // initial dataset
        const base: Shipment[] = [
          { shipmentId: 'SHP001', status: 'In Transit', location: 'Delhi' },
          { shipmentId: 'SHP002', status: 'Delivered', location: 'Mumbai' },
          { shipmentId: 'SHP003', status: 'Pending', location: 'Chennai' },
          { shipmentId: 'SHP004', status: 'In Transit', location: 'Bangalore' },
          { shipmentId: 'SHP005', status: 'Pending', location: 'Hyderabad' },
        ];
        if (!cancelled) {
          setShipments(base);
          setError(null);
        }
      } catch (e: any) {
        if (!cancelled) setError(e.message || 'Init load failed');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [initialDelayMs]);

  const randomMutate = useCallback(() => {
    setShipments(prev => {
      if (prev.length === 0) return prev;
      const clone = [...prev];
      const index = Math.floor(Math.random() * clone.length);
      const current = clone[index];
      // random status different from current
      const newStatusOptions = STATUSES.filter(s => s !== current.status);
      const newStatus = newStatusOptions[Math.floor(Math.random() * newStatusOptions.length)];
      clone[index] = { ...current, status: newStatus };
      return clone;
    });
  }, []);

  // Simulated WebSocket / EventSource pushing updates
  useEffect(() => {
    if (loading || error) return; // wait for initial load
    timerRef.current = window.setInterval(() => {
      randomMutate();
    }, tickMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [tickMs, loading, error, randomMutate]);

  const statusCounts = shipments.reduce<Record<string, number>>((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});

  return { shipments, loading, error, statusCounts };
}

export default useShipments;