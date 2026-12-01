import { client } from "../../libs/client";
import styles from "../../styles/Home.module.scss";

import type { GetStaticPropsContext } from "next";

export const getStaticProps = async (context: GetStaticPropsContext) => {
    let id = context.params?.id;
    if (Array.isArray(id)){
        id = id[0];
    }
    const data = await client.get({endpoint: "blogs", contentId: id});

    return{
        props: {
            blog: data,
        },
    };
};

export const getStaticPaths = async () => {
    const data = await client.get({ endpoint: "blogs" });
    type BlogContent = { id: string };
    const paths = data.contents.map((content:BlogContent) => `/blog/${content.id}`);
    return {
        paths,
        fallback: false,
    }
};

type Blog = {
    title: string;
    publishedAt: string;
    body: string;
};

export default function BlogId({ blog }: { blog: Blog }) {
    return(
        <main className={styles.main}>
            <h1 className={styles.title}>{blog.title}</h1>
            <p className={styles.publishedAt}>{blog.publishedAt}</p>
            <div dangerouslySetInnerHTML={{ __html: `${blog.body}`}}
            className={styles.post}
            ></div>
        </main>
    )
}