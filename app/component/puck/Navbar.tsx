import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import React from 'react'

export default function NavbarComponent() {
  return (
    
      <Navbar expand="md" className="navbar-custom">
                <Container>
                    <Navbar.Brand href="/">
                        <img src="/Images/logoHome.png" width="40" height="40" alt="" />
                    </Navbar.Brand>
                    <Navbar.Toggle />
                    <Navbar.Collapse>
                        <Nav className="d-flex gap-4" >
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                TIN TỨC - SỰ KIỆN
                                </Nav.Link>
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                VĂN BẢN PHÁP LUẬT
                                </Nav.Link>
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                CHƯƠNG TRÌNH - KẾ HOẠCH
                                </Nav.Link>
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                TƯ VẤN VIÊN PHÁP LÝ
                                </Nav.Link>
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                THỦ TỤC HÀNH CHÍNH
                                </Nav.Link>
                                <Nav.Link href="/login" style={{fontSize: "16px"}}>
                                NGHIÊN CỨU TRAO ĐỔI
                                </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
    
  )
}


