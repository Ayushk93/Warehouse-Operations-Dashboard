"use client";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ShipmentsTable from "../components/ShipmentsTable";
import ShipmentStatusChart from "../components/ShipmentStatusChart";
import { ShipmentsProvider, useShipmentsContext } from "../context/ShipmentsContext";
import AIRecommendations from "../components/AIRecommendation";

function DashboardInner() {
    const [token, setToken] = useState<string | null>(null);
    const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');
    const { shipments, statusCounts } = useShipmentsContext();
    const router = useRouter();

    useEffect(() => {
        const storedToken = localStorage.getItem("jwt");
        if (!storedToken) {
            router.replace("/login");
            return;
        }
        setToken(storedToken);
    }, [router]);
    const chartData = useMemo(() => {
        return Object.entries(statusCounts).map(([status, count]) => ({ status, count }));
    }, [statusCounts]);

    if (!token) {
        return <p>Checking authentication...</p>; // loading state while verifying token / redirecting
    }

    return (
        <div style={{ padding: "2rem" }}>
                        <h2>📦 Real-Time Dashboard</h2>
                        <p className="text-muted small mb-1">Authenticated with mock token: <code>{token}</code></p>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <span className="small text-secondary">Chart:</span>
                            <div className="btn-group btn-group-sm" role="group" aria-label="Chart type">
                                <button type="button" className={`btn btn-outline-primary ${chartType==='bar'?'active':''}`} onClick={() => setChartType('bar')}>Bar</button>
                                <button type="button" className={`btn btn-outline-primary ${chartType==='pie'?'active':''}`} onClick={() => setChartType('pie')}>Pie</button>
                            </div>
                            <span className="small text-secondary ms-auto">Live shipments: {shipments.length}</span>
                        </div>
            <div className="row g-4">
                <div className="col-lg-7">
                    <ShipmentsTable />
                </div>
                <div className="col-lg-5">
                    <ShipmentStatusChart type={chartType} data={chartData} />
                </div>
                <AIRecommendations />
            </div>
        </div>
    );
}

export default function Dashboard() {
    return (
        <ShipmentsProvider>
            <DashboardInner />
        </ShipmentsProvider>
    );
}
