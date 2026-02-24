// app/component/puck/appfooter.tsx

import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../styles.css";

export default function AppFooter() {
  return (
    <div className="footer-wrapper">
      <footer className="footer-root">
        {/* Logo */}
        <Image
          src="/Images/logo.png"
          alt="Logo"
          width={77}
          height={102}
          className="footer-logo"
        />

        {/* Title */}
        <h1 className="footer-title">
          HỖ TRỢ PHÁP LÝ CHO DOANH NGHIỆP
        </h1>

        {/* Editor info */}
        <p className="footer-editor">
          Trưởng Ban biên tập: Đồng chí Lê Vệ Quốc - Cục trưởng Cục Phổ
          biến, giáo dục pháp luật
        </p>

        {/* Contact */}
        <div className="footer-contact">
          <p>Giấy phép số: 28/GP-BC ngày 25/03/2005.</p>
          <p>Địa chỉ: 58-60 Trần Phú, Ba Đình, Hà Nội.</p>
          <p>Điện thoại: 024.62739643</p>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Disclaimer */}
        <p className="footer-disclaimer">
          Ghi rõ nguồn Cổng thông tin điện tử Bộ Tư Pháp (www.moj.gov.vn)
          khi trích dẫn lại thông tin từ địa chỉ này.
        </p>
      </footer>
    </div>
  );
}

/* ================= CSS: app-footer.css =================

.footer-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
}

.footer-root {
  position: relative;
  width: 1464px;
  height: 286px;
  background: #0280cd;
  color: #fff;
  font-family: "Helvetica Neue", sans-serif;
  overflow: hidden;
}

.footer-logo {
  position: absolute;
  top: 73px;
  left: 104px;
}

.footer-title {
  position: absolute;
  top: 55px;
  left: 205px;
  width: 391px;
  height: 19px;
  font-weight: 700;
  font-size: 20px;
  line-height: 100%;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.footer-editor {
  position: absolute;
  top: 82px;
  left: 210px;
  width: 610px;
  font-weight: 400;
  font-size: 15px;
  line-height: 35px;
  text-align: center;
  margin: 0;
}

.footer-contact {
  position: absolute;
  top: 118px;
  left: 210px;
  font-weight: 300;
  font-size: 14px;
  line-height: 20px;
}

.footer-contact p {
  margin: 0 0 4px;
}

.footer-divider {
  position: absolute;
  top: 216px;
  left: 104px;
  width: 1235px;
  border-top: 1px solid #d9d9d9;
}

.footer-disclaimer {
  position: absolute;
  top: 228px;
  left: 376px;
  width: 692px;
  font-weight: 300;
  font-size: 15px;
  line-height: 35px;
  text-align: center;
  margin: 0;
}

====================================================== */