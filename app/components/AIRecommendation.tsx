"use client"; // for Next.js 13+ app directory

import React, { useState, useEffect } from "react";
import { Card, ListGroup, Badge, Button } from "react-bootstrap";

interface Recommendation {
  id: number;
  type: string;
  message: string;
}

const mockRecommendations: Recommendation[] = [
  {
    id: 1,
    type: "Delay Prediction",
    message: "Shipment #1023 may be delayed by 2 days due to heavy traffic."
  },
  {
    id: 2,
    type: "Route Optimization",
    message: "Suggested alternative route for Shipment #1018 to save 30 mins."
  },
  {
    id: 3,
    type: "Delay Prediction",
    message: "Shipment #1040 likely delayed by 1 day due to warehouse backlog."
  },
  {
    id: 4,
    type: "Route Optimization",
    message: "Shipment #1055 can merge with Shipment #1056 for efficiency."
  }
];

const AIRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  // Simulate fetching AI recommendations
  useEffect(() => {
    // Pick 2 random recommendations for demo
    const shuffled = mockRecommendations.sort(() => 0.5 - Math.random());
    setRecommendations(shuffled.slice(0, 2));
  }, []);

  return (
    <Card className="p-3 mt-3">
      <Card.Title>AI Recommendations</Card.Title>
      <ListGroup variant="flush">
        {recommendations.map((rec) => (
          <ListGroup.Item key={rec.id}>
            <Badge bg={rec.type === "Delay Prediction" ? "danger" : "success"} className="me-2">
              {rec.type}
            </Badge>
            {rec.message}
          </ListGroup.Item>
        ))}
      </ListGroup>
      <Button
        variant="primary"
        size="sm"
        className="mt-2"
        onClick={() => {
          const shuffled = mockRecommendations.sort(() => 0.5 - Math.random());
          setRecommendations(shuffled.slice(0, 2));
        }}
      >
        Refresh Recommendations
      </Button>
    </Card>
  );
};

export default AIRecommendations;
