import React from "react";
import { Container, Card, Button } from "react-bootstrap";

export default function Bai3() {
  return (
    <Container className="mt-4 d-flex justify-content-center gap-3">
      {/* Card 1 */}
      <Card style={{ width: "300px" }} className="shadow-sm h-100">
        <Card.Img
          variant="top"
          src="https://vietbis.vn/Image/Picture/Laptop/macbook-air-2018.jpg"
        />
        <Card.Body>
          <Card.Title>MacBook Air 2018</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power
            for what I need
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <span className="fw-bold">30.000.000 đ</span>
          </div>
        </Card.Body>
      </Card>
      <Card style={{ width: "300px" }} className="shadow-sm h-100">
        <Card.Img
          height={"270px"}
          variant="top"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlV-wGpE9omxAvpk45vGc630px78gpLXvBYw&s"
        />
        <Card.Body>
          <Card.Title>MacBook Pro 2019</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power
            for what I need.
          </Card.Text>
          <div className="d-flex justify-content-between align-items-center">
            <Button variant="primary">Xem chi tiết</Button>
            <span className="fw-bold">30.000.000 đ</span>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
