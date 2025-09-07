import React, { useState } from "react";
import Alert from "react-bootstrap/Alert";

export default function Bai5() {
  const [show, setShow] = useState(true);

  return (
    <div className="d-flex flex-column justify-content-center align-items-center">
      <Alert
        variant="success"
        onClose={() => setShow(false)}
        dismissible
        className="w-50"
      >
        <Alert.Heading>Thêm tài khoản thành công</Alert.Heading>
      </Alert>

      <Alert
        variant="danger"
        onClose={() => setShow(false)}
        dismissible
        className="w-50"
      >
        <Alert.Heading>Thêm mới tài khoản thất bại</Alert.Heading>
      </Alert>

      <Alert
        variant="warning"
        onClose={() => setShow(false)}
        dismissible
        className="w-50"
      >
        <Alert.Heading>Tên không được để trống</Alert.Heading>
      </Alert>
    </div>
  );
}
