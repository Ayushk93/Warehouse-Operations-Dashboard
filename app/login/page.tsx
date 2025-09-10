"use client";

import { useState } from "react";
import { Form, Button, FloatingLabel } from "react-bootstrap";
import { useRouter } from "next/navigation";
import routes from "../routes";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // prevent page reload

        // Simulate JWT fetch (hardcoded token)
        const mockToken = "mock-jwt-token-12345";

        console.log("Email:", email);
        console.log("Password:", password);
        console.log("Token:", mockToken);

    // Save token to localStorage (for client hooks)
    localStorage.setItem("jwt", mockToken);
    // Also set a cookie so middleware can protect routes
    document.cookie = `jwt=${mockToken}; path=/; max-age=3600`;

        // Redirect to dashboard
        router.push(routes.dashboard);
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <Form onSubmit={handleSubmit} className="p-4 rounded shadow bg-white" style={{ width: "350px" }}>
                <h3 className="mb-3 text-center">Login</h3>

                <FloatingLabel controlId="floatingEmail" label="Email address" className="mb-3">
                    <Form.Control type="email" placeholder="name@example.com" value={email}
                        onChange={(e) => setEmail(e.target.value)} />
                </FloatingLabel>

                <FloatingLabel controlId="floatingPassword" label="Password" className="mb-3">
                    <Form.Control type="password" placeholder="Password" value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                </FloatingLabel>

                <Button variant="primary" type="submit" className="w-100">
                    Login
                </Button>
            </Form>
        </div>
    );
}
