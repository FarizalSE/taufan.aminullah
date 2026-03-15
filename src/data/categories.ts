export type CategoryGalleryItem = {
  id: number;
  image: string;
  title: string;
};

export type CategoryItem = {
  id: number;
  title: string;
  slug: string;
  image: string;
  description: string;
  longDescription: string;
  focus: string[];
  gallery: CategoryGalleryItem[];
};

export const categories: CategoryItem[] = [
  {
    id: 1,
    title: "Photography",
    slug: "photography",
    image: "/assets/image.jpg",
    description: "Kumpulan karya fotografi dengan berbagai gaya visual.",
    longDescription:
      "Photography merupakan ruang eksplorasi visual yang menampilkan karya-karya dengan komposisi, cahaya, dan cerita yang kuat. Halaman ini dirancang untuk menampilkan koleksi visual secara modern, bersih, dan menarik.",
    focus: ["Portrait", "Nature", "Street", "Composition"],
    gallery: [
      {
        id: 1,
        image: "/assets/image.jpg",
        title: "Photography Work 1",
      },
      {
        id: 2,
        image: "/assets/image.jpg",
        title: "Photography Work 2",
      },
      {
        id: 3,
        image: "/assets/image.jpg",
        title: "Photography Work 3",
      },
      {
        id: 4,
        image: "/assets/image.jpg",
        title: "Photography Work 4",
      },
    ],
  },
  {
    id: 2,
    title: "UI/UX",
    slug: "ui-ux",
    image: "/images/categories/category-8.jpg",
    description: "Inspirasi desain antarmuka dan pengalaman pengguna.",
    longDescription:
      "UI/UX berfokus pada bagaimana sebuah produk digital terlihat, terasa, dan digunakan. Halaman ini dapat menampilkan showcase desain, komponen antarmuka, dan pendekatan pengalaman pengguna yang konsisten.",
    focus: ["Wireframe", "Design System", "User Flow", "Prototyping"],
    gallery: [
      {
        id: 1,
        image: "/images/categories/category-8.jpg",
        title: "UI/UX Work 1",
      },
      {
        id: 2,
        image: "/images/categories/category-4.jpg",
        title: "UI/UX Work 2",
      },
      {
        id: 3,
        image: "/images/categories/category-2.jpg",
        title: "UI/UX Work 3",
      },
      {
        id: 4,
        image: "/images/categories/category-1.jpg",
        title: "UI/UX Work 4",
      },
    ],
  },
  {
    id: 3,
    title: "Graphic Design",
    slug: "graphic-design",
    image: "/images/categories/category-4.jpg",
    description: "Eksplorasi karya desain grafis modern dan menarik.",
    longDescription:
      "Graphic Design menampilkan karya visual yang kuat dalam warna, layout, tipografi, dan komunikasi pesan. Halaman ini cocok untuk menampilkan poster, branding, hingga eksperimen visual secara elegan.",
    focus: ["Branding", "Typography", "Layout", "Creative Visual"],
    gallery: [
      {
        id: 1,
        image: "/images/categories/category-4.jpg",
        title: "Graphic Design Work 1",
      },
      {
        id: 2,
        image: "/images/categories/category-9.jpg",
        title: "Graphic Design Work 2",
      },
      {
        id: 3,
        image: "/images/categories/category-10.jpg",
        title: "Graphic Design Work 3",
      },
      {
        id: 4,
        image: "/images/categories/category-6.jpg",
        title: "Graphic Design Work 4",
      },
    ],
  },
];