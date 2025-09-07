import React from 'react'
import Button from 'react-bootstrap/Button';
export default function Bai1() {
  return (
    <div style={{marginLeft: "200px"}}>
      <Button style={{marginRight: "5px"}} variant="primary">Lưu</Button>
      <Button style={{marginRight: "5px"}} variant="secondary">Hủy</Button>
      <Button style={{marginRight: "5px"}} variant="success">Thành công</Button>
      <Button style={{marginRight: "5px"}} variant="warning">Cảnh báo</Button>
      <Button style={{marginRight: "5px"}} variant="danger">Báo lỗi</Button>
      <Button style={{marginRight: "5px"}} variant="info">Thông tin</Button>
      <Button variant="link">Đường dẫn</Button>
    </div>
  )
}
