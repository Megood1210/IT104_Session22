import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function Bai8() {
  return (
    <Container className="mt-5">
      <h3 className="text-center mb-4">Đăng ký tài khoản</h3>
      <Form className="mx-auto" style={{ maxWidth: "600px" }}>
        <Row className="mb-3">
          <Col>
            <Form.Group controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Nhập email" />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="formPassword">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control type="password" placeholder="Nhập mật khẩu" />
            </Form.Group>
          </Col>
        </Row>
        <Form.Group className="mb-3" controlId="formName">
          <Form.Label>Họ và tên</Form.Label>
          <Form.Control type="text" placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formAddress">
          <Form.Label>Địa chỉ</Form.Label>
          <Form.Control type="text" placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Group>
        <Row className="mb-3">
          <Col>
            <Form.Group controlId="formCity">
              <Form.Label>Thành phố</Form.Label>
              <Form.Select>
                <option>Hà Nội</option>
                <option>Hồ Chí Minh</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="formDistrict">
              <Form.Label>Quận</Form.Label>
              <Form.Select>
                <option>Thanh Xuân</option>
                <option>Cầu Giấy</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="formZip">
              <Form.Label>Mã bưu điện</Form.Label>
              <Form.Control type="text"/>
            </Form.Group>
          </Col>
        </Row>
        <div className="text-center">
          <Button variant="primary" type="submit" style={{ width: "60%" }} >
            Submit
          </Button>
        </div>
      </Form>
    </Container>
  );
}
