import type { Config, Slot } from "@puckeditor/core";
import HeaderBlock from "./app/component/puck/HeaderBlock";
import NavbarComponent from "./app/component/puck/Navbar";
import { Clock4 } from "lucide-react";

type ComponentProps = {
  Header: Record<string, unknown>;
  Navbar: Record<string, unknown>;
  Grid: {
    numberCol: number;
    gap: number;
    verticalPadding: number;
    children: Slot;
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
          type: "select",
          options: Array.from({ length: 5 }, (_, i) => ({
            label: `${(i + 1) * 8}px`,
            value: (i + 1) * 8,
          })),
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
        spanCol: { type: "number", min: 1, max: 4 },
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
        verticlePadding: 10,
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
