export interface GalleryItem {
  id: string
  imageUrl: string
  title: string
  category: string
  aspectRatio: number
  width: number
  height: number
  color?: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    imageUrl: "/bob-brewer-pJGA1LYp_lc-unsplash.jpg",
    title: "Urban Landscape",
    category: "architecture",
    aspectRatio: 0.85, // 4177x4890 = portrait
    width: 2.72,
    height: 3.2,
    color: "#4A5F6A",
  },
  {
    id: "2",
    imageUrl: "/christian-rebero-twahirwa-ggtFONGaWTo-unsplash.jpg",
    title: "City Vista",
    category: "architecture",
    aspectRatio: 1.33, // 4032x3024 = landscape
    width: 3.8,
    height: 2.85,
    color: "#5A6A7A",
  },
  {
    id: "3",
    imageUrl: "/emmy-shingiro-RCgVLCmgpPU-unsplash.jpg",
    title: "Modern Architecture",
    category: "architecture",
    aspectRatio: 1.33, // 4608x3456 = landscape
    width: 3.8,
    height: 2.85,
    color: "#3A4A5A",
  },
  {
    id: "4",
    imageUrl: "/emmy-shingiro-bfPerAo-hNc-unsplash.jpg",
    title: "Contemporary Structure",
    category: "architecture",
    aspectRatio: 1.33, // 4608x3456 = landscape
    width: 3.8,
    height: 2.85,
    color: "#4A5A6A",
  },
  {
    id: "5",
    imageUrl: "/faustin-t-cryqKSeLX74-unsplash.jpg",
    title: "Scenic View",
    category: "nature",
    aspectRatio: 1.5, // 5472x3648 = landscape
    width: 3.9,
    height: 2.6,
    color: "#2A4A5A",
  },
  {
    id: "6",
    imageUrl: "/jack-shen-X9PXl4MA3fE-unsplash.jpg",
    title: "Natural Beauty",
    category: "nature",
    aspectRatio: 0.75, // 3024x4032 = portrait
    width: 2.4,
    height: 3.2,
    color: "#3A5A6A",
  },
  {
    id: "7",
    imageUrl: "/jeremy-stewardson-1HmPxC8G5uI-unsplash.jpg",
    title: "Landscape I",
    category: "nature",
    aspectRatio: 1.03, // 3846x3729 = square-ish
    width: 3.09,
    height: 3.0,
    color: "#2F4F5F",
  },
  {
    id: "8",
    imageUrl: "/jeremy-stewardson-Jg2OYq3nRwE-unsplash.jpg",
    title: "Landscape II",
    category: "nature",
    aspectRatio: 1.18, // 5361x4529 = landscape
    width: 3.54,
    height: 3.0,
    color: "#3F5F6F",
  },
  {
    id: "9",
    imageUrl: "/jeremy-stewardson-M4L0MgfncCY-unsplash.jpg",
    title: "Landscape III",
    category: "nature",
    aspectRatio: 1.28, // 5985x4686 = landscape
    width: 3.68,
    height: 2.88,
    color: "#4F6F7F",
  },
  {
    id: "10",
    imageUrl: "/michael-muli-0d8KvgODpgQ-unsplash.jpg",
    title: "Natural Wonder",
    category: "nature",
    aspectRatio: 1.5, // 4272x2848 = landscape
    width: 3.9,
    height: 2.6,
    color: "#2A3A4A",
  },
  {
    id: "11",
    imageUrl: "/one-zone-studio-Ymvodp-2JuE-unsplash.jpg",
    title: "Studio Perspective",
    category: "abstract",
    aspectRatio: 2.03, // 3949x1945 = wide landscape
    width: 4.06,
    height: 2.0,
    color: "#5A6A8A",
  },
  {
    id: "12",
    imageUrl: "/pat-whelen-Godt1kxZiXA-unsplash.jpg",
    title: "Artistic Vision",
    category: "abstract",
    aspectRatio: 0.67, // 4480x6720 = portrait
    width: 2.14,
    height: 3.2,
    color: "#4A5A7A",
  },
  {
    id: "13",
    imageUrl: "/reagan-m--DqVT5f7olY-unsplash.jpg",
    title: "Nature Scene I",
    category: "nature",
    aspectRatio: 0.86, // 3668x4258 = portrait
    width: 2.75,
    height: 3.2,
    color: "#3A4A6A",
  },
  {
    id: "14",
    imageUrl: "/reagan-m-IkDu_hd6_Qw-unsplash.jpg",
    title: "Nature Scene II",
    category: "nature",
    aspectRatio: 0.8, // 2247x2809 = portrait
    width: 2.56,
    height: 3.2,
    color: "#2A4A6A",
  },
]
