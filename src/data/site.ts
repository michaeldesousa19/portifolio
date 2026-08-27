export const site = {
  name: "Michael de Sousa",
  age: 20,
  email: "michaeldesousa250@gmail.com",
  socials: [
    {
      id: "email",
      href: "mailto:michaeldesousa250@gmail.com",
      handle: "michaeldesousa250@gmail.com",
    },
    {
      id: "phone",
      href: "https://wa.me/5548998058034",
      handle: "+55 48 99805-8034",
    },
    {
      id: "instagram",
      href: "https://instagram.com/_zxmkxz_",
      handle: "@_zxmkxz_",
    },
  ],
} as const;

export const navItems = [
  { id: "home" },
  { id: "about" },
  { id: "projects" },
  { id: "skills" },
  { id: "contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];
