import React from "react";
import Dropdown from "react-bootstrap/Dropdown";

export default function Bai4() {
  return (
    <div className="d-flex justify-content-center align-items-center">
      <Dropdown>
        <Dropdown.Toggle
          variant="white"
          className="border border-secondary "
        >
          Nguyễn Văn Nam
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">Cài đặt</Dropdown.Item>
          <Dropdown.Item href="#/action-2">Đổi mật khẩu</Dropdown.Item>
          <Dropdown.Item href="#/action-3">Đăng xuất</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}
