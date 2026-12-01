/** نقشهٔ دسته‌بندی‌ها: slug در URL = مقدار category در دیتابیس */
export const CATEGORIES: Record<
  string,
  { title: string; category: string }
> = {
  "پیراهن": { title: "پیراهن مردانه", category: "پیراهن" },
  "هودی و سوییشرت": {
    title: "هودی و سوییشرت",
    category: "هودی و سوییشرت",
  },
  "کاپشن": { title: "کاپشن مردانه", category: "کاپشن" },
  "شلوار لی": { title: "شلوار جین", category: "شلوار لی" },
  "شلوار پارچه ای": {
    title: "شلوار پارچه‌ای",
    category: "شلوار پارچه ای",
  },
  "تی شرت": { title: "تی‌شرت مردانه", category: "تی شرت" },
  "کت تک": { title: "کت تک", category: "کت تک" },
  "شلوارک": { title: "شلوارک", category: "شلوارک" },
  "کفش روزمره": { title: "کفش روزمره", category: "کفش روزمره" },
  "کفش رسمی": { title: "کفش رسمی", category: "کفش رسمی" },
  "بوت و نیم بوت": {
    title: "بوت و نیم‌بوت",
    category: "بوت و نیم بوت",
  },
  "کلاه": { title: "کلاه", category: "کلاه" },
  "عطر و ادکلن": { title: "عطر و ادکلن", category: "عطر و ادکلن" },
  "کمربند": { title: "کمربند", category: "کمربند" },
};

export function getCategoryInfo(slug: string | undefined) {
  if (!slug) return null;
  return CATEGORIES[slug] ?? null;
}

export function isValidCategory(slug: string | undefined): boolean {
  return !!slug && slug in CATEGORIES;
}