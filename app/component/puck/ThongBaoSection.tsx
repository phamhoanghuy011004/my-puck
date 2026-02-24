"use client";

import { useEffect, useState } from "react";

interface TbItem {
  ten: string;
}

export default function ThongBaoSection() {
  const [data, setData] = useState<TbItem[]>([]);

  useEffect(() => {
    fetch("http://10.10.20.77:8057/items/thong_bao?fields=ten")
      .then(res => res.json())
      .then(json => setData(json.data || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="thongbao-box">
      <div className="thongbao-header">
        🔔 THÔNG BÁO
      </div>

      <div className="thongbao-list">
        {data.map((item, i) => (
          <div key={i} className="thongbao-item">
            🔹 {item.ten}
          </div>
        ))}
      </div>
    </div>
  );
}
