import React, { useEffect, useState } from 'react';

const API_KEY = "6c8cc96e5fa8e1b01dcdb3d053dbf583"; // 👈 Replace with your actual GNews API key
const API_URL = `https://gnews.io/api/v4/search?q=movie&lang=en&token=${API_KEY}`;

const NewsSection = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        if (data.articles) {
          setArticles(data.articles.slice(0, 6)); // only 6 news cards
        } else {
          console.error("No articles found");
        }
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="  py-10 px-4 max-w-7xl mx-auto">
      <h2 className=" text-3xl font-bold text-center mb-8">🎬 Movie Industry News</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-justify">
        {articles.map((article, idx) => (
          <div key={idx} className="bg-gray-800 shadow-lg rounded-lg overflow-hidden">
            {article.image && (
              <img src={article.image} alt={article.title} className="w-100 h-100 object-contain object-top" />
            )}
            <div className="p-4 mt-[-112px] flex flex-col justify-between h-56">
              <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
              <p className="text-gray-400 text-sm mb-3">
                {article.description?.slice(0, 100)}...
              </p>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
