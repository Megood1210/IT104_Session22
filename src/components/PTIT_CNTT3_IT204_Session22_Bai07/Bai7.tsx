import React from 'react'
import Toast from 'react-bootstrap/Toast';
export default function Bai7() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center mt-3">
        <Toast>
        <Toast.Header>
            <strong className="me-auto">Cảnh báo</strong>
        </Toast.Header>
        <Toast.Body>Lỗi kết nối máy chủ</Toast.Body>
        </Toast>
    </div>
  )
}
