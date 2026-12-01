export type NavLinkItem = {
  label: string;
  to: string;
};

export type NavCategory = {
  id: string;
  label: string;
  items: NavLinkItem[];
};

/** لینک‌های اصلی منو (دسکتاپ و موبایل) */
export const mainLinks: NavLinkItem[] = [
  { label: "جدیدترین‌ها", to: "/new-products" },
  { label: "تخفیف‌ها", to: "/discounts" },
];

/** دسته‌بندی لباس */
export const clothesCategory: NavCategory = {
  id: "clothes",
  label: "لباس",
  items: [
    { label: "پیراهن", to: "/پیراهن" },
    { label: "سوییشرت و هودی", to: "/هودی و سوییشرت" },
    { label: "کاپشن", to: "/کاپشن" },
    { label: "شلوار جین", to: "/شلوار لی" },
    { label: "شلوار پارچه‌ای", to: "/شلوار پارچه ای" },
    { label: "تیشرت", to: "/تی شرت" },
    { label: "کت تک", to: "/کت تک" },
    { label: "شلوارک", to: "/شلوارک" },
  ],
};

/** دسته‌بندی کفش */
export const shoesCategory: NavCategory = {
  id: "shoes",
  label: "کفش",
  items: [
    { label: "کفش روزمره", to: "/کفش روزمره" },
    { label: "کفش رسمی", to: "/کفش رسمی" },
    { label: "بوت و نیم بوت", to: "/بوت و نیم بوت" },
  ],
};

/** دسته‌بندی اکسسوری */
export const accessoriesCategory: NavCategory = {
  id: "accessories",
  label: "اکسسوری",
  items: [
    { label: "کلاه", to: "/کلاه" },
    { label: "ادکلن", to: "/عطر و ادکلن" },
    { label: "کمربند", to: "/کمربند" },
  ],
};

export const allCategories: NavCategory[] = [
  clothesCategory,
  shoesCategory,
  accessoriesCategory,
];