
import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

interface MenuItem {
  ten: string;
}

function AppHeader() {
  const [menu, setMenu] = useState<MenuItem[]>([]);

  useEffect(() => {
    fetch("http://10.10.20.77:8057/items/main_menus?filter[menu_cha_id][_null]=true&fields=ten")
      .then((res) => res.json())
      .then((data) => setMenu(data.data));
  }, []);

  return (
    <>
      <header className="header-master">
        {/* TOP HEADER - Cao 168px theo thiết kế */}
        <div className="header-top-container">
          
          {/* Logo - Image 24 */}
          <div className="logo-wrapper">
            <Image
              src="/Images/logo.png"
              alt="Logo"
              width={90}
              height={119}
              priority
            />
          </div>

          {/* Title - HỖ TRỢ PHÁP LÝ CHO DOANH NGHIỆP */}
          <h1 className="header-title-main">
            HỖ TRỢ PHÁP LÝ CHO DOANH NGHIỆP
          </h1>

          {/* Search Box - Group 19 */}
          <div className="search-group-19">
            <input type="text" placeholder="Tìm kiếm..." className="search-input-custom" />
            <button className="search-btn-custom">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
          </div>

          {/* Đăng nhập */}
          <div className="login-section-custom">
            <a href="/login" className="login-link">
              <div className="login-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                  <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
                </svg>
              </div>
              <span>Đăng nhập</span>
            </a>
          </div>
        </div>

        
      </header>

      <style jsx>{`
        .header-master {
          width: 1440px;
          height: 168px;
          background: #ffffff;
          margin: 0 auto;
          position: relative;
          opacity: 1;
        }

        .header-top-container {
          position: relative;
          width: 100%;
          height: 130px; /* Dành chỗ cho navbar phía dưới */
        }

        /* Image 24 */
        .logo-wrapper {
          position: absolute;
          width: 89.89px;
          height: 118.88px;
          top: 29px;
          left: 71px;
          opacity: 1;
        }

        /* HỖ TRỢ PHÁP LÝ CHO DOANH NGHIỆP */
        .header-title-main {
          position: absolute;
          width: 703px;
          height: 50.34px;
          top: 63px;
          left: 178.41px;
          
          font-family: "Helvetica Neue", Arial, sans-serif;
          font-weight: 700;
          font-size: 36px;
          line-height: 100%;
          color: #017fcc;
          text-align: center;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Group 19 - Search Box */
        .search-group-19 {
          position: absolute;
          width: 269px;
          height: 33px;
          top: 72px;
          left: 1004.41px;
          background: #ffffff;
          border: 1px solid #0281cd;
          display: flex;
          align-items: center;
          border-radius: 4px;
          overflow: hidden;
        }
        .search-input-custom {
          border: none;
          outline: none;
          padding-left: 10px;
          width: 230px;
          height: 100%;
          font-size: 14px;
        }
        .search-btn-custom {
          background: #0281cd;
          border: none;
          width: 39px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* Đăng nhập */
        .login-section-custom {
          position: absolute;
          width: 90px;
          height: 53.58px;
          top: 61.48px;
          left: 1280.41px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .login-link {
          text-decoration: none;
          color: #0280cd;
          font-family: "Helvetica Neue", sans-serif;
          font-weight: 700;
          font-size: 14px;
          text-align: center;
        }
        .login-icon-box {
            color: #0280cd;
            margin-bottom: 2px;
        }

        /* Navbar Custom */
        .navbar-custom {
          background: #ffffff;
          border-top: 1px solid #eee;
          position: absolute;
          bottom: 0;
          width: 100%;
        }
        .nav-item-text {
          font-weight: 600;
          color: #333 !important;
          margin-right: 20px;
        }
      `}</style>
    </>
  );
}

export default AppHeader;