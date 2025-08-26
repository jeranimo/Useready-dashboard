import type { NavigationType } from "@/types"

export const navigationsData: NavigationType[] = [
  {
    title: "Dashboards",
    items: [
      {
        title: "Chat",
        href: "/dashboards/demo",
        iconName: "Cat",
      },
      {
        title: "Analytics",
        href: "/dashboards/analytics",
        iconName: "ChartPie",
      },
      {
        title: "CRM",
        href: "/dashboards/crm",
        iconName: "ChartBar",
      },
    ],
  },
  {
    title: "Pages",
    items: [
      {
        title: "Pricing",
        href: "/pages/pricing",
        iconName: "CircleDollarSign",
      },
      {
        title: "Payment",
        href: "/pages/payment",
        iconName: "CreditCard",
      },
      {
        title: "Settings",
        href: "/pages/account/settings",
        iconName: "UserCog",
      },
      {
        title: "Products",
        iconName: "Package",
        items: [
          {
            title: "List",
            href: "/",
            label: "Soon",
          },
          {
            title: "Add",
            href: "/",
            label: "Soon",
          },
          {
            title: "Category",
            href: "/",
            label: "Soon",
          },
        ],
      },
      {
        title: "Orders",
        iconName: "ShoppingBasket",
        items: [
          {
            title: "List",
            href: "/",
            label: "Soon",
          },
          {
            title: "Details",
            href: "/",
            label: "Soon",
          },
        ],
      },
      {
        title: "Customers",
        iconName: "Users",
        items: [
          {
            title: "List",
            href: "/",
            label: "Soon",
          },
          {
            title: "Details",
            href: "/",
            label: "Soon",
          },
        ],
      },
    ],
  },
  {
    title: "Apps",
    items: [
      {
        title: "Email",
        href: "/apps/email",
        iconName: "AtSign",
      },
      {
        title: "Chat",
        href: "/apps/chat",
        iconName: "MessageCircle",
      },
      {
        title: "Calendar",
        href: "/apps/calendar",
        iconName: "Calendar",
      },
      {
        title: "Kanban",
        href: "/apps/kanban",
        iconName: "Grid2x2",
      },
      // {
      //   title: "Todo",
      //   href: "#",
      //   label: "Soon",
      //   iconName: "ListTodo",
      // },
    ],
  },
  {
    title: "Design System",
    items: [
      {
        title: "Forms",
        iconName: "TextCursorInput",
        items: [
          {
            title: "Basic Inputs",
            href: "/forms/basic-inputs",
          },
          {
            title: "File Dropzones",
            href: "/forms/file-dropzones",
          },
          {
            title: "Form Layouts",
            href: "/forms/form-layouts",
          },
          {
            title: "Pickers",
            href: "/forms/pickers",
          },
          {
            title: "Select and Tags",
            href: "/forms/select-and-tags",
          },
        ],
      },
      {
        title: "Tables",
        href: "/tables",
        iconName: "Table",
      },
      {
        title: "Charts",
        iconName: "ChartArea",
        items: [
          {
            title: "Area Charts",
            href: "/charts/area-charts",
          },
          {
            title: "Bar Charts",
            href: "/charts/bar-charts",
          },
          {
            title: "Composed Charts",
            href: "/charts/composed-charts",
          },
          {
            title: "Line Charts",
            href: "/charts/line-charts",
          },
          {
            title: "Pie Charts",
            href: "/charts/pie-charts",
          },
          {
            title: "Radar Charts",
            href: "/charts/radar-charts",
          },
          {
            title: "Radial Bar Charts",
            href: "/charts/radial-bar-charts",
          },
          {
            title: "Scatter Charts",
            href: "/charts/scatter-charts",
          },
          {
            title: "Treemap Charts",
            href: "/charts/treemap-charts",
          },
        ],
      },
      {
        title: "Icons",
        iconName: "Smile",
        items: [
          {
            title: "Lucide",
            href: "/icons/lucide",
          },
          {
            title: "React Icons",
            href: "/icons/react-icons",
          },
        ],
      },
      {
        title: "Cards",
        iconName: "SquareSquare",
        items: [
          {
            title: "Analytics",
            href: "/cards/analytics",
          },
          {
            title: "Statistics",
            href: "/cards/statistics",
          },
        ],
      },
    ],
  },
]
