import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaThLarge, FaListUl } from "react-icons/fa";
import defaultNews from '../../assets/images/News/default-news.png'
import defaultEvent from '../../assets/images/News/default-event.png'
import defaultAnno from '../../assets/images/News/default-anno.png'

const News = () => {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('newsView') || 'grid'
    } catch (e) {
      return 'grid'
    }
  })

  // Sample static data
  const sampleNews = [
    {
      id: 5,
      category: "event",
      title: "IMHO UK Charity Gala 2025",
      content:
        "A celebration of elegance and purpose featuring fine dining, live music, and dance — dedicated to supporting the Jaffna Jaipur Prosthetic Centre and enhancing online educational access for orphanages.#IMHO #ukcharity #crystalbanquetinghall",
      image_url: "",
      created_at: "2025-10-16",
    },
    {
      id: 4,
      category: "event",
      title: "IMHO UK Charity Gala 2025",
      content:
        "A celebration of elegance and purpose featuring fine dining, live music, and dance — dedicated to supporting the Jaffna Jaipur Prosthetic Centre and enhancing online educational access for orphanages.#IMHO #ukcharity #crystalbanquetinghall",
      image_url: "",
      created_at: "2025-10-16",
    },
    {
      id: 3,
      category: "announcement",
      title: "IMHO UK Charity Gala 2025",
      content:
        "✨ Save the Date ✨Join us for the IMHO UK Charity Gala 2025 in aid of Primary Care Development in UK. 💙 📅 Sunday, 5th October 2025 📍 Crystal Banqueting Hall, Uxbridge Road, London ⏰ Doors open 5:30 PM An evening of compassion, community, and change – together, let’s make a difference! 🌍❤",
      image_url: "",
      created_at: "2025-08-15",
    },
    {
      id: 2,
      category: "latest",
      title: "IMHO-UK Launches New Health Initiative",
      content:
        `✨ Join us at the IMHO UK Charity Gala 2025 ✨
            An evening of fine dining, live music, and dance in support of the Jaffna Jaipur Prosthetic Centre and Online Educational Facilities for Orphanages.
            📅 Sunday, 5th October 2025
            📍 Crystal Banqueting Hall, London
            🎟️ Tickets: £50pp` ,
      image_url: "",
      created_at: "2025-08-15",
    },
    {
      id: 1,
      category: "latest",
      title: "IMHO-UK Launches New Health Initiative",
      content:
        `✨ Join us at the IMHO UK Charity Gala 2025 ✨
            An evening of fine dining, live music, and dance in support of the Jaffna Jaipur Prosthetic Centre and Online Educational Facilities for Orphanages.
            📅 Sunday, 5th October 2025
            📍 Crystal Banqueting Hall, London
            🎟️ Tickets: £50pp` ,
      image_url: "",
      created_at: "2025-08-15",
    },
  ]

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setNews(sampleNews)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('newsView', viewMode)
    } catch (e) { }
  }, [viewMode])

  const formatDate = (d) => new Date(d).toLocaleDateString('en-GB')

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-900">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Latest News & Updates
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stay informed about our latest initiatives, impact stories, and
            community outreach programs.
          </p>
        </div>
      </section>

      {/* View Toggle */}
      <div className="flex justify-center mt-5">
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-md border">

          <button
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-300 ${viewMode === 'grid'
              ? 'bg-primary-600 text-white shadow'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <FaThLarge />
            Grid
          </button>

          <button
            onClick={() => setViewMode('list')}
            aria-pressed={viewMode === 'list'}
            className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all duration-300 ${viewMode === 'list'
              ? 'bg-primary-600 text-white shadow'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <FaListUl />
            List
          </button>

        </div>
      </div>

      {/* News Articles */}
      <section className="section-padding">
        <div className="container-max">
          {news.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📰</div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                No News Articles Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                We're working on bringing you the latest updates. Check back
                soon!
              </p>
            </div>
          ) : (
            <div>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                  {/* Latest News */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-4 text-blue-600">
                      Latest News
                    </h2>

                    {news
                      .filter(item => item.category === 'latest')
                      .map(article => (
                        <Link
                          key={article.id}
                          to={`/news/${article.id}`}
                          className={`flex flex-col sm:flex-row gap-4 py-4 border-b last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition items-start`}
                        >
                          <img
                            src={article.image_url || defaultNews}
                            alt={article.title}
                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                            onError={(e) => { e.target.src = defaultNews }}
                          />

                          <div>
                            <h3 className="font-semibold line-clamp-2 text-gray-900 dark:text-white">
                              {article.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                              {formatDate(article.created_at)}
                              
                            </p>
                          </div>
                          
                        </Link>
                      ))}
                  </div>

                  {/* Announcements */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-4 text-green-600">
                      Announcements
                    </h2>

                    {news
                      .filter(item => item.category === 'announcement')
                      .map(article => (
                        <Link
                          key={article.id}
                          to={`/news/${article.id}`}
                          className={`flex flex-col sm:flex-row gap-4 py-4 border-b last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition items-start`}
                        >
                          <img
                            src={article.image_url || defaultAnno}
                            alt={article.title}
                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                            onError={(e) => { e.target.src = defaultAnno }}
                          />

                          <div>
                            <h3 className="font-semibold line-clamp-2 text-gray-900 dark:text-white">
                              {article.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                              {formatDate(article.created_at)}
                            </p>
                          </div>
                        </Link>
                      ))}
                  </div>

                  {/* Events & Campaign Updates */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-4 text-red-600">
                      Events & Campaign Updates
                    </h2>

                    {news
                      .filter(item => item.category === 'event')
                      .map(article => (
                        <Link
                          key={article.id}
                          to={`/news/${article.id}`}
                          className={`flex flex-col sm:flex-row gap-4 py-4 border-b last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition items-start`}
                        >
                          <img
                            src={article.image_url || defaultEvent}
                            alt={article.title}
                            className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                            onError={(e) => { e.target.src = defaultEvent }}
                          />

                          <div>
                            <h3 className="font-semibold line-clamp-2 text-gray-900 dark:text-white">
                              {article.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                              {formatDate(article.created_at)}
                            </p>
                          </div>
                        </Link>
                      ))}
                  </div>

                </div>
              ) : (
                // List view: single column, newest first
                <div className="space-y-4">
                  {news
                    .slice()
                    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                    .map(article => (
                      <Link
                        key={article.id}
                        to={`/news/${article.id}`}
                        className={`flex flex-col sm:flex-row items-start gap-4 p-4 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-700 transition bg-white dark:bg-gray-800 shadow-lg`}
                      >
                        <img
                          src={article.image_url || (article.category === 'event' ? defaultEvent : article.category === 'announcement' ? defaultAnno : defaultNews)}
                          alt={article.title}
                          className="w-28 h-20 sm:w-32 sm:h-24 object-cover rounded-lg flex-shrink-0"
                          onError={(e) => { e.target.src = defaultNews }}
                        />

                        <div className="flex-1">
                          <div className="text-sm text-gray-500 mb-1">{formatDate(article.created_at)} • {article.category}</div>
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2">{article.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mt-2 line-clamp-3">{article.content.substring(0, 160)}{article.content.length > 160 ? '...' : ''}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

    </div>
  )
}

export default News
