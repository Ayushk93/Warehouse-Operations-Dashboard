"use client";

import { useState, useMemo, useEffect } from "react";
import { Table, Form, Row, Col, Badge, Spinner, Alert, Card } from "react-bootstrap";
import { Shipment, STATUS_COLORS } from "../types/shipments";
import { useShipmentsContext } from "../context/ShipmentsContext";

export default function ShipmentsTable() {
    const { shipments, loading, error, statusCounts } = useShipmentsContext();
    const [searchInput, setSearchInput] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortKey, setSortKey] = useState<keyof Shipment>("shipmentId");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    // Filter + Sort
    const filteredShipments = useMemo(() => {
        let result = shipments;

        if (statusFilter !== "All") {
            result = result.filter((s) => s.status === statusFilter);
        }

    if (searchTerm) {
            result = result.filter((s) =>
                s.shipmentId.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        result = [...result].sort((a, b) => {
            const aVal = a[sortKey];
            const bVal = b[sortKey];

            if (typeof aVal === "string" && typeof bVal === "string") {
                return sortOrder === "asc"
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }
            return 0;
        });

        return result;
    }, [shipments, searchTerm, statusFilter, sortKey, sortOrder]);

    const counts = statusCounts as Record<string, number>;

    const handleSort = (key: keyof Shipment) => {
        if (sortKey === key) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortOrder("asc");
        }
    };

    // Debounce search input -> searchTerm
    useEffect(() => {
        const id = setTimeout(() => setSearchTerm(searchInput), 200);
        return () => clearTimeout(id);
    }, [searchInput]);

    const sortIcon = (key: keyof Shipment) => {
        if (sortKey !== key) return <span className="text-muted ms-1" style={{fontSize:'0.65rem'}}>↕</span>;
        return sortOrder === 'asc' ? <span className="ms-1" aria-label="ascending">▲</span> : <span className="ms-1" aria-label="descending">▼</span>;
    };

    if (loading) return <Spinner animation="border" role="status" />;

    if (error) return <Alert variant="danger">{error}</Alert>;

    return (
        <div>
            {/* Controls */}
            <Row className="mb-3">
                <Col md={6}>
                    <Form.Control
                        type="text"
                        placeholder="Search by Shipment ID..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        aria-label="Search shipments by ID"
                    />
                </Col>
                <Col md={6}>
                    <Form.Select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Delivered">Delivered</option>
                        <option value="In Transit">In Transit</option>
                        <option value="Pending">Pending</option>
                    </Form.Select>
                </Col>
            </Row>

            {/* Status Counts */}
            <div className="mb-3">
                <Badge bg="success" className="me-2">
                    Delivered: {counts.Delivered}
                </Badge>
                <Badge bg="info" className="me-2">
                    In Transit: {counts["In Transit"]}
                </Badge>
                <Badge bg="warning" text="dark">
                    Pending: {counts.Pending}
                </Badge>
            </div>

            {/* Table */}
                        <Table striped bordered hover responsive className="align-middle">
                <thead>
                    <tr>
                                                <th role="button" onClick={() => handleSort("shipmentId")} aria-sort={sortKey==='shipmentId'? (sortOrder==='asc'?'ascending':'descending') : 'none'}>Shipment ID {sortIcon('shipmentId')}</th>
                                                <th role="button" onClick={() => handleSort("status") } aria-sort={sortKey==='status'? (sortOrder==='asc'?'ascending':'descending') : 'none'}>Status {sortIcon('status')}</th>
                                                <th role="button" onClick={() => handleSort("location") } aria-sort={sortKey==='location'? (sortOrder==='asc'?'ascending':'descending') : 'none'}>Location {sortIcon('location')}</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredShipments.length > 0 ? (
                        filteredShipments.map((s) => (
                            <tr key={s.shipmentId}>
                                <td>{s.shipmentId}</td>
                                                                <td>
                                                                    <Badge bg="" style={{ backgroundColor: STATUS_COLORS[s.status as keyof typeof STATUS_COLORS] || '#888' }}>
                                                                        {s.status}
                                                                    </Badge>
                                                                </td>
                                <td>{s.location}</td>
                            </tr>
                        ))
                    ) : (
                                                <tr>
                                                    <td colSpan={3} className="p-4">
                                                        <Card className="text-center border-0 bg-light">
                                                            <Card.Body>
                                                                <div style={{fontSize:'2.5rem'}}>📭</div>
                                                                <h6 className="mt-2 mb-1">No shipments found</h6>
                                                                <p className="text-muted small mb-0">Try adjusting filters or clearing the search.</p>
                                                            </Card.Body>
                                                        </Card>
                                                    </td>
                                                </tr>
                    )}
                </tbody>
            </Table>
        </div>
    );
}
