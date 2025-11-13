import axios from "axios";
import { GetStaticProps } from "next";
import styles from "@/styles/Articles.module.css";

interface Article {
  id: number;
  title: string;
  body: string;
}

interface ArticleProps {
  articles: Article[];
}

export default function Articles({ articles }: ArticleProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Article List</h1>
      <div className={styles.articlesGrid}>
        {articles.map((article) => {
          return (
            <article key={article.id} className={styles.articleCard}>
              <h2 className={styles.articleTitle}>{article.title}</h2>
              <p className={styles.articleBody}>{article.body}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );

    return {
      props: {
        articles: response.data,
      },
    };
  } catch (err) {
    console.error("Error fetching articles: ", err);
    return {
      props: {
        articles: [],
      },
    };
  }
};
