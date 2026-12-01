import { client } from "../libs/client";
import styles from "../styles/Home.module.scss";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

//SSG
export const getStaticProps = async () => {
  const data = await client.get({ endpoint: "blogs" });
  console.log(data);

  return {
    props: {
      blog: data.contents,
    },
  };
};

type Blog = {
  id: string;
  title: string;
  // 必要に応じて他のプロパティも追加
};

type HomeProps = {
  blog: Blog[];
};

export default function Home({ blog }: HomeProps) {
  return (
  <div className={styles.container}>
    <ul>
      {blog.map((blog) =>(
        <li key={blog.id}>
          <Link href={`blog/${blog.id}`}>
            {blog.title}
          </Link>
        </li>
      ))}
      </ul>
    </div>
  );
}
