import { Plus_Jakarta_Sans } from "next/font/google";
import "@/components/home/home.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Layout for the redesigned homepage and the blog.
export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`tf ${jakarta.variable}`}>{children}</div>;
}
