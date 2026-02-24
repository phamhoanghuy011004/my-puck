import type { Config, Slot } from "@puckeditor/core";
import HeaderBlock from "./app/component/puck/HeaderBlock";
import NavbarComponent from "./app/component/puck/Navbar";
import VbplSection from "./app/component/puck/VbplSection";
import ThongBaoSection from "./app/component/puck/ThongBaoSection";
import appfooter from "./app/component/puck/appfooter";
import { Clock4 } from "lucide-react";
import Appfooter from "./app/component/puck/appfooter";

type ComponentProps = {
  Header: Record<string, unknown>;
  Navbar: Record<string, unknown>;
  VbplSection: Record<string, unknown>;
  ThongBaoSection: Record<string, unknown>;
  appfooter: Record<string, unknown>;
  Grid: {
    numberCol: number;
    gap: number;
    verticalPadding: number;
    children: Slot;
  };
  Grid2: {
    numberCol: number;
    gap: number;
    verticalPadding: number;
    children: Slot;
    spanCol: number;
    spanRow: number;
    width: number;
    justify: "start" | "center" | "end";
  };

  Flex: {
    children: Slot;
    direction: "row" | "column";
    justifyContent: "start" | "center" | "end";
    flexwrap: "nowrap" | "wrap";
    padding: number;
    gap: number;
    spanCol: number;
    spanRow: number;
  };

  Card: {
    spanCol: number;
    spanRow: number;
    text: string;
  };
  SupportCard: {
  imageWidth: number;
  src: string;
  text: string;
  backgroundColor: string;
  textColor: string;
};
  Item: {
  time: string;
  title: string;
};
  Text: {
    textAlign: "left" | "center" | "right";
    title: string;
    size: number;
    spanCol: number;
    spanRow: number;
  };
  Image: {
    src: string;
    width: number;
    spanCol: number;
    spanRow: number;
  };
  Heading: {
    size: number;
    weight: number;
    text: string;
    color: string;
    level: string;
    textAlign: "left" | "center" | "right";
    backgroundColor: string;
    verticlePadding: number;
  };
  News: {
    title: string;
    content: string;
  };
  Line: {
    width: number;
    borderColor: string;
    margin: number;
  };
  Space: {
    size: number;
  };
};

type RootProps = {
  title: string;
  description: string;
};

export const config: Config<ComponentProps, RootProps> = {
  components: {
    Header: {
      render: () => <HeaderBlock />,
    },
    Navbar: {
      render: () => <NavbarComponent />,
    },
    VbplSection: {
      render: () => <VbplSection />,
    },
    ThongBaoSection: {
      render: () => <ThongBaoSection />,
    },
    appfooter: {
      render: () => <Appfooter />,
    },
    Grid: {
      fields: {
        numberCol: {
          type: "number",
        },
        gap: {
          type: "number",
        },
        verticalPadding: {
          type: "select",
          options: Array.from({ length: 20 }, (_, i) => ({
            label: `${(i + 1) * 8}px`,
            value: (i + 1) * 8,
          })),
        },
        children: {
          type: "slot",
        },
      },
      defaultProps: {
        numberCol: 4,
        gap: 24,
        verticalPadding: 8,
        children: null,
      },
      render: ({ children: Children, numberCol, gap, verticalPadding }) => {
        return (
          <Children
            className="container"
            style={{
              display: "grid",
              padding: `${verticalPadding}px`,
              gap: `${gap}px`,
              gridTemplateColumns: `repeat(${numberCol}, 1fr)`,
            }}
          />
        );
      },
    },
    Grid2: {
      inline: true,

      fields: {
        numberCol: { type: "number" },
        gap: { type: "number" },
        verticalPadding: {
          type: "number",
        },
        children: { type: "slot" },
        spanCol: {
          label: "Grid Columns",
          type: "number",
        },
        spanRow: {
          label: "Grid Rows",
          type: "number",
        },
        width: { type: "number" },
        justify: {
          type: "radio",
          options: [
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "End", value: "end" },
          ],
        },
      },

      defaultProps: {
        numberCol: 4,
        gap: 24,
        verticalPadding: 0,
        spanCol: 4,
        spanRow: 1,
        width: 100,
        justify: "start",
        children: [],
      },

      render: ({
  children: Children,
  numberCol,
  gap,
  verticalPadding,
  spanCol = 1,
  spanRow = 1,
  puck,
}) => {
  return (
    <Children
      ref={puck.dragRef}
      className="container"
      style={{
        display: "grid",

        // grid placement (nested)
        gridColumn: `span ${spanCol}`,
        gridRow: `span ${spanRow}`,

        // grid layout
        gridTemplateColumns: `repeat(${numberCol}, 1fr)`,
        gridAutoRows: "min-content",
        gridAutoFlow: "row",

        gap: `${gap}px`,

        // ⭐ chỉ padding dọc — ngang do container lo
        paddingTop: `${verticalPadding}px`,
        paddingBottom: `${verticalPadding}px`,

        height: "fit-content",
        alignContent: "start",
      }}
    />
  );


},


    },

    Flex: {
      inline: true,
      fields: {
        children: { type: "slot" },
        direction: {
          type: "radio",
          options: [
            { label: "Row", value: "row" },
            { label: "Column", value: "column" },
          ],
        },
        flexwrap: {
          label: "Wrap",
          type: "radio",
          options: [
            { label: "True", value: "wrap" },
            { label: "False", value: "nowrap" },
          ],
        },
        justifyContent: {
          label: "Justify Content",
          type: "radio",
          options: [
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "End", value: "end" },
          ],
        },
        gap: {
          type: "number",
        },
        padding: {
          type: "number",
        },
        spanCol: { type: "number" },
        spanRow: { type: "number" },
      },
      defaultProps: {
        children: [],
        direction: "row",
        justifyContent: "start",
        gap: 24,
        flexwrap: "wrap",
        padding: 0,
        spanCol: 1,
        spanRow: 1,
      },
      render: ({
        children: Children,
        direction,
        flexwrap,
        justifyContent,
        gap,
        padding,
        spanCol,
        spanRow,
        puck,
      }) => {
        return (
          <Children
            ref={puck.dragRef}
            style={{
              display: "flex",
              flexDirection: `${direction}`,
              flexWrap: `${flexwrap}`,
              justifyContent: `${justifyContent}`,
              gap: `${gap}px`,
              padding: `${padding}px`,
              gridColumn: `span ${spanCol}`,
              gridRow: `span ${spanRow}`,
            }}
          />
        );
      },
    },

    Text: {
      fields: {
        textAlign: {
          type: "radio",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        title: {
          type: "text",
        },
        size: {
          type: "number",
        },
        spanCol: { type: "number", min: 1, max: 4 },
        spanRow: { type: "number", min: 1, max: 20 },
      },
      defaultProps: {
        textAlign: "left",
        title: "Hello, Puck!",
        size: 16,
        spanCol: 1,
        spanRow: 1,
      },
      inline: true,
      render: ({ title, textAlign, size, spanCol, spanRow, puck }) => {
        return (
          <p
            ref={puck.dragRef}
            style={{
              textAlign,
              gridColumn: `span ${spanCol}`,
              gridRow: `span ${spanRow}`,
              fontSize: `${size}px`,
            }}
          >
            {title}
          </p>
        );
      },
    },

    Card: {
      fields: {
        spanCol: { type: "number", min: 1, max: 20 },
        spanRow: { type: "number", min: 1, max: 20 },
        text: { type: "text" },
      },
      defaultProps: {
        spanCol: 1,
        spanRow: 1,
        text: "Card",
      },
      inline: true, // Enable inline mode, removing the Puck wrapper
      render: ({ text, spanCol, spanRow, puck }) => (
        <div
          ref={puck.dragRef} // Let Puck know this element is draggable
          style={{
            gridColumn: `span ${spanCol}`,
            gridRow: `span ${spanRow}`,
          }}
        >
          {text}
        </div>
      ),
    },
    SupportCard: {
  inline: true,

  fields: {
    src: {
      type: "text",
      label: "Image file name (ví dụ: icon1.png)",
    },
    text: {
      type: "text",
    },
    backgroundColor: {
      type: "select",
      options: [
        { label: "Blue", value: "#0280CD" },
        { label: "Dark Blue", value: "#014282" },
        { label: "Gray", value: "#333333" },
      ],
    },
    textColor: {
      type: "select",
      options: [
        { label: "White", value: "#FFFDFD" },
        { label: "Black", value: "#000000" },
      ],
    },
    imageWidth: {
      type: "number",
      label: "Image width (%)",
    },
    
    
  },

  defaultProps: {
    src: "icon1.png",
    text: "Tài liệu hỗ trợ pháp luật cho doanh nghiệp",
    backgroundColor: "#0280CD",
    textColor: "#FFFDFD",
    imageWidth: 40,
  },

  render: ({
    src,
    text,
    backgroundColor,
    textColor, 
    imageWidth,
    puck,
  }) => {
    const SIZE = 154.27;

    return (
      <div
        ref={puck.dragRef}
        style={{
          // width: SIZE,
          height: SIZE,
          backgroundColor,
          borderRadius: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
          padding: 16,
          cursor: "pointer",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/icon/${src}`}
          alt=""
          style={{
            width: `${imageWidth}%`,
            height: "auto",
            marginBottom: 16,
          }}
        />

        <p
          style={{
            fontFamily: "Helvetica Neue",
            fontWeight: 500,
            fontSize: 12,
            lineHeight: "15px",
            textAlign: "center",
            color: textColor,
            
            margin: 0,
          }}
        >
          {text}
        </p>
      </div>
    );
  },
},
    Item: {
  inline: true,

  fields: {
    time: {
      type: "text",
      label: "Time",
    },
    title: {
      type: "text",
      label: "Title",
    },
  },

  defaultProps: {
    time: "10:48",
    title:
      "Quy định mức lương chuyên gia tư vấn làm cơ sở cho việc xác định giá gói thầu",
  },

  render: ({ time, title, puck }) => {
    return (
      <div
        ref={puck.dragRef}
        style={{
          height: 49,
          borderTop: "1px solid #EEEEEE",
          display: "flex",
          alignItems: "center",
          position: "relative",
          boxSizing: "border-box",
        }}
      >

        {/* Time */}
        <div
          style={{
            width: 60,
            paddingLeft: 10,
            fontFamily: "Helvetica Neue",
            fontSize: 14,
            lineHeight: "22px",
            color: "#62748D",
          }}
        >
          {time}
        </div>


        {/* Line 19 */}
        <div
          style={{
            width: 1,
            height: 25,
            background: "#EEEEEE",
            marginRight: 10,
          }}
        />


        {/* Title */}
        <div
          style={{
            fontFamily: "Helvetica Neue",
            fontWeight: 500,
            fontSize: 16,
            color: "#182940",
            flex: 1,
          }}
        >
          {title}
        </div>

      </div>
    );
  },
},
    Image: {
      inline: true,
      fields: {
        src: { type: "text" },
        width: { type: "number" },
        spanCol: { type: "number" },
        spanRow: { type: "number" },
      },
      defaultProps: {
        src: "anh-01.png",
        width: 100,
        spanCol: 1,
        spanRow: 1,
      },
      render: ({ src, width, spanCol, spanRow, puck }) => {
        return (
          <div
            ref={puck.dragRef}
            style={{
              gridColumn: `span ${spanCol}`,
              gridRow: `span ${spanRow}`,
              width: "100%",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/${src}`}
              alt=""
              style={{
                width: `${width}%`,
                height: "auto",
              }}
            />
          </div>
        );
      },
    },
    Heading: {
      inline: true,
      fields: {
        text: { type: "textarea" },
        backgroundColor: {
          type: "select",
          options: [
            { label: "Màu xanh", value: "#017FCD" },
            { label: "Màu trắng", value: "white" },
          ],
        },
        color: {
          type: "select",
          options: [
            { label: "Màu trắng", value: "white" },
            { label: "Màu xanh ", value: "#0280CD" },
            { label: "Màu đen ", value: "black" },
          ],
        },
        level: {
          type: "select",
          options: [
            { label: "H1", value: "h1" },
            { label: "H2", value: "h2" },
            { label: "H3", value: "h3" },
            { label: "H4", value: "h4" },
            { label: "H5", value: "h5" },
            { label: "H6", value: "h6" },
          ],
        },
        size: { type: "number" },
        textAlign: {
          type: "radio",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
        weight: {
          type: "select",
          options: Array.from({ length: 9 }, (_, i) => ({
            label: `${i * 100}`,
            value: i * 100,
          })),
        },
        verticlePadding: {
          type: "select",
          options: Array.from({ length: 20 }, (_, i) => ({
            label: `${(i + 1) * 2}px`,
            value: (i + 1) * 2,
          })),
        },
      },
      defaultProps: {
        text: "Heading",
        backgroundColor: "white",
        color: "black",
        level: "h1",
        size: 30,
        textAlign: "left",
        verticlePadding: 0,
        weight: 700,
      },
      render: ({
        backgroundColor,
        color,
        level,
        size,
        text,
        textAlign,
        verticlePadding,
        weight,
        puck,
      }) => {
        const Tag = (level || "h2") as React.ElementType;
        return (
          <Tag
            ref={puck.dragRef}
            className="container"
            style={{
              textAlign,
              color,
              backgroundColor,
              fontSize: `${size}px`,
              fontWeight: weight,
              padding: `${verticlePadding}px 0`,
            }}
          >
            {text}
          </Tag>
        );
      },
    },
    News: {
      inline: true,
      fields: {
        title: { type: "text" },
        content: { type: "textarea" },
      },
      defaultProps: {
        title:
          "Chỉ thị của Thủ tướng Chính phủ về thúc đẩy phát triển doanh nghiệp vừa và nhỏ",
        content:
          "Thủ tướng Chính phủ yêu cầu thực hiện quyết liệt mục tiêu phát triển doanh nghiệp nhỏ và vừa nhanh, bền vững, tăng trưởng về số lượng, chất lượng, quy mô, hiệu quả hoạt động và đóng góp quan trọng vào nền kinh tế. Phấn đấu từ nay đến năm 2030 có thêm ít nhất 1 triệu doanh nghiệp...",
      },
      render: ({ title, content, puck }) => {
        return (
          <div ref={puck.dragRef}>
            <h3
              style={{
                fontWeight: 600,
                fontSize: 20,
                color: "#0280CD",
                cursor: "pointer",
              }}
            >
              {title}
            </h3>
            <p
              style={{
                fontWeight: 300,
                fontSize: 16,
                color: "#000000",
                textIndent: 30,
                textAlign: "justify",
              }}
            >
              {content}
            </p>

            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex gap-2 align-items-center">
                <Clock4 size={14} color="#014282" />
                <p
                  className="m-0"
                  style={{ fontSize: "12px", color: "#bfbdbd" }}
                >
                  1 giờ trước
                </p>
              </div>
              <p
                className="m-0"
                style={{ fontWeight: 100, fontSize: 14, color: "#bfbdbd" }}
              >
                Xem thêm
              </p>
            </div>
          </div>
        );
      },
    },
    Line: {
      fields: {
        width: { type: "number" },
        borderColor: {
          type: "select",
          options: [
            { label: "Màu xanh", value: "#0280CD" },
            { label: "Màu xám", value: "#D9D9D9" },
          ],
        },
        margin: { type: "number" },
      },
      defaultProps: {
        width: 100,
        borderColor: "#0280CD",
        margin: 10,
      },

      render: ({ width, borderColor, margin }) => {
        return (
          <div
            className="container"
            style={{
              width: `${width}%`,
              border: `1px solid ${borderColor}`,
              margin: `${margin}px auto`,
            }}
          />
        );
      },
    },
    Space: {
      fields: {
        size: {
          type: "select",
          options: Array.from({ length: 20 }, (_, i) => ({
            label: `${(i + 1) * 8}px`,
            value: (i + 1) * 8,
          })),
        },
      },
      defaultProps: {
        size: 24,
      },
      render: ({ size }) => {
        return <div style={{ height: `${size}px` }}></div>;
      },
    },
  },
};

export default config;
