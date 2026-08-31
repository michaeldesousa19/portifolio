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
      id: "github",
      href: "https://github.com/michaeldesousa19",
      handle: "@michaeldesousa19",
    },
    {
      id: "phone",
      href: "https://wa.me/5548999698267",
      handle: "+55 48 99969-8267",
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
