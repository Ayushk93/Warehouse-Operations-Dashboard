"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Navbar, Container, Button } from "react-bootstrap";
import routes from "../routes";

function NavbarComponent() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("jwt");
    document.cookie = "jwt=; path=/; max-age=0";
        router.push(routes.login);
    };

    return (
        <Navbar expand="lg" bg="dark" data-bs-theme="dark" className="shadow-sm">
            <Container>
                <Navbar.Brand as={Link} href={routes.dashboard} className="fw-semibold">
                    Dashboard
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar" />
                <Navbar.Collapse id="main-navbar">
                    <div className="ms-auto d-flex align-items-center gap-2">
                        <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavbarComponent;