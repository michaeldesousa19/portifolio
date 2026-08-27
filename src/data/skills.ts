export const skillGroups = [
  {
    id: "languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C#", icon: "csharp" },
      { name: "Rust", icon: "rust" },
      { name: "C", icon: "c" },
    ],
  },
  {
    id: "frontend",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "TSX", icon: "tsx" },
    ],
  },
  {
    id: "desktop",
    items: [
      { name: "C#", icon: "csharp" },
      { name: "XAML", icon: "xaml" },
      { name: "QML", icon: "qml" },
    ],
  },
  {
    id: "database",
    items: [
      { name: "SQL", icon: "sql" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    id: "systems",
    items: [
      { name: "YARA", icon: "yara" },
      { name: "PowerShell", icon: "powershell" },
      { name: "Batch / CMD", icon: "batch" },
      { name: "Bash", icon: "bash" },
    ],
  },
] as const;
