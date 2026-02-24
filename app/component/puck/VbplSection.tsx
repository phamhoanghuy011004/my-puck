"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import "./VanBanSearch.css"; // Chúng ta sẽ định nghĩa CSS ở dưới

export default function VanBanSearch() {
  return (
    <div className="vanban-page">
      {/* FILTER BAR */}
      <div className="filter-bar">
        <div className="filter-item">
          <label>Loại văn bản</label>
          <Form.Select>
            <option>Tất cả</option>
            {/* Thêm options thực tế nếu cần */}
          </Form.Select>
        </div>

        <div className="filter-item">
          <label>Phân loại</label>
          <Form.Select>
            <option>Tất cả</option>
          </Form.Select>
        </div>

        <div className="filter-item">
          <label>Cơ quan ban hành</label>
          <Form.Select>
            <option>Tất cả</option>
          </Form.Select>
        </div>

        <div className="filter-item year-range">
          <label>Năm phát hành</label>
          <div className="year-group">
            <Form.Select>
              <option>Từ năm</option>
              {/* Có thể map years từ 2000 -> current */}
            </Form.Select>
            <Form.Select>
              <option>Đến năm</option>
            </Form.Select>
          </div>
        </div>

        <Button variant="primary" className="search-button">
          Tìm kiếm
        </Button>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {/* LEFT - TABLE */}
        <div className="table-section">
          <div className="table-header">
            <div className="col-so-ky-hieu">Số/Ký hiệu</div>
            <div className="col-ngay">Ngày phát hành</div>
            <div className="col-trich-yeu">Trích yếu</div>
          </div>

          <div className="table-body">
            {[1, 2, 3, 4].map((_, index) => (
              <div
                key={index}
                className={`table-row ${index % 2 === 1 ? "odd" : ""}`}
              >
                <div className="col-so-ky-hieu bold">85/2024/TT-BTC</div>
                <div className="col-ngay bold">29/11/2024</div>
                <div className="col-trich-yeu">
                  Thông tư 85/2024/TT-BTC sửa đổi thông tư 69/2022/TT-BTC hướng
                  dẫn chứng chỉ bảo hiểm, chứng chỉ đại lý bảo hiểm
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - THÔNG BÁO SIDEBAR */}
        <div className="thongbao-sidebar">
          <div className="thongbao-header">
            <span className="icon">🔔</span> THÔNG BÁO
          </div>

          <div className="thongbao-list">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="thongbao-item">
                Công văn của Bộ Xây dựng giải quyết những vấn đề pháp lý của
                doanh nghiệp tại Diễn đàn Kinh doanh và pháp luật năm 2024
              </div>
            ))}
          </div>

          {/* Scrollbar giả giống Figma */}
          <div className="custom-scrollbar">
            <div className="scrollbar-track">
              <div className="scrollbar-thumb"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}