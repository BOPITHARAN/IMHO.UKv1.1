import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import defaultNews from '../../assets/images/News/default-news-f.png'
import defaultEvent from '../../assets/images/News/default-event-f.png'
import defaultAnno from '../../assets/images/News/default-anno-f.png'

const NewsDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Same mock data as News.jsx
  const sampleNews = [
    {
      id: 1,
      category: "latest",
      title: "IMHO-UK Launches New Health Initiative",
      content:
        "A celebration of elegance and purpose featuring fine dining, live music, and dance — dedicated to supporting the Jaffna Jaipur Prosthetic Centre and enhancing online educational access for orphanages.   #IMHO #ukcharity #crystalbanquetinghall",
      image_url: "",
      created_at: "2025-08-15"
    },
    {
      id: 2,
      category: "announcement",
      title: "Volunteer Recruitment Open",
      content: "✨ Save the Date ✨Join us for the IMHO UK Charity Gala 2025 in aid of Primary Care Development in UK. 💙 📅 Sunday, 5th October 2025 📍 Crystal Banqueting Hall, Uxbridge Road, London ⏰ Doors open 5:30 PM An evening of compassion, community, and change – together, let’s make a difference! 🌍❤",
      image_url: "...",
      created_at: "2025-08-20"
    },
    {
      id: 3,
      category: "event",
      title: "IMHO UK Charity Gala 2025",
      content: "✨ Save the Date ✨Join us for the IMHO UK Charity Gala 2025 in aid of Primary Care Development in UK. 💙 📅 Sunday, 5th October 2025 📍 Crystal Banqueting Hall, Uxbridge Road, London ⏰ Doors open 5:30 PM An evening of compassion, community, and change – together, let’s make a difference! 🌍❤",
      image_url: "...",
      created_at: "2025-10-05"
    }
  ]

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const foundArticle = sampleNews.find(
        (item) => item.id === parseInt(id, 10)
      )
      if (foundArticle) {
        setArticle(foundArticle)
      } else {
        setError('Article not found')
      }
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <button
            onClick={() => navigate('/news')}
            className="btn-primary"
          >
            Back to News
          </button>
        </div>
      </div>
    )
  }
  const getArticleImage = (article) => {
    if (!article?.image_url || article.image_url === "...") {
      switch (article.category) {
        case "latest":
          return defaultNews
        case "announcement":
          return defaultAnno
        case "event":
          return defaultEvent
        default:
          return defaultNews
      }
    }

    return article.image_url
  }

  return (
    <div className="min-h-screen pt-20">
      <article className="section-padding">
        <div className="container-max max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            to="/news"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline mb-8"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to News
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {new Date(article.created_at).toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
              {article.title}
            </h1>
          </header>

          {/* Featured Image */}
          <div className="mb-8">
            <img
              src={getArticleImage(article)}
              alt={article.title}
              className=" h-64 md:h-96  rounded-lg shadow-lg"
              onError={(e) => {
                e.target.src = defaultNews
              }}
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
              {article.content}
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Share this article
            </h3>
            <div className="flex space-x-4">
              {/* Twitter */}
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <span>Twitter</span>
              </a>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors duration-200"
              >
                <span>Facebook</span>
              </a>

              {/* LinkedIn */}
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">More News</h3>
            <Link
              to="/news"
              className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:underline"
            >
              View all news articles
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

export default NewsDetail
