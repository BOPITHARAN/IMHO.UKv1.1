import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { MapPin, Calendar, CheckCircle, Clock } from 'lucide-react';

// Using placeholder images for the single-file example. In a real app, these would be the imported assets.
const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
const MED_IMG = 'https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
const EDU_IMG = 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
const HEALTH_IMG = 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

// Centralized mock data structure
const categoryData = {
  'frontline-medical': {
    title: 'Frontline Medical Support',
    description: 'Providing crucial medical assistance and supplies to underserved communities and areas affected by crises.',
    current: [
      {
        id: 'med-c1',
        title: 'Emergency Medical Clinics - Northern Province',
        date: 'Ongoing',
        location: 'Vanni District',
        image: MED_IMG,
        description: 'Establishing mobile medical clinics to provide primary care and essential medications to remote villages.'
      },
      {
        id: 'med-c2',
        title: 'Palliative Care Initiative',
        date: 'Ongoing',
        location: 'Northern Province',
        image: MED_IMG,
        description: 'An international collaborative effort aimed at easing pain and improving quality of life for patients and families facing serious illnesses.'
      }
    ],
    past: [
      {
        id: 'med-p1',
        title: 'COVID-19 Relief Medical Supplies',
        date: 'Completed 2022',
        location: 'Multiple Regions',
        image: MED_IMG,
        description: 'Distribution of PPE, oxygen concentrators, and basic medical supplies during the pandemic peak.'
      }
    ]
  },
  'educational-programmes': {
    title: 'Educational Programmes',
    description: 'Empowering the next generation through access to quality education, resources, and infrastructure.',
    current: [
      {
        id: 'edu-c1',
        title: 'Primary School Supply Distribution',
        date: 'Ongoing',
        location: 'Eastern Province',
        image: EDU_IMG,
        description: 'Providing essential school supplies, backpacks, and uniforms to students from low-income families.'
      }
    ],
    past: [
      {
        id: 'edu-p1',
        title: 'Rural Library Construction',
        date: 'Completed 2023',
        location: 'Central Province',
        image: EDU_IMG,
        description: 'Built and stocked three community libraries with over 5,000 books and computer access points.'
      },
      {
        id: 'edu-p2',
        title: 'Teacher Training Workshops',
        date: 'Completed 2022',
        location: 'Northern Province',
        image: EDU_IMG,
        description: 'Conducted modern pedagogical training for 200+ primary educators.'
      }
    ]
  },
  'community-health': {
    title: 'Community Health Programme',
    description: 'Fostering healthier communities through sanitation, nutrition, and preventative health initiatives.',
    current: [
      {
        id: 'health-c1',
        title: 'Food and Flood Relief',
        date: 'Ongoing',
        location: 'Affected Regions',
        image: HEALTH_IMG,
        description: 'Providing immediate food packages, clean water, and temporary shelter materials to flood victims.'
      },
      {
        id: 'health-c2',
        title: 'Clean Water Wells Project',
        date: 'Ongoing',
        location: 'Dry Zone',
        image: HEALTH_IMG,
        description: 'Constructing deep tube wells to ensure reliable access to safe drinking water year-round.'
      }
    ],
    past: [
      {
        id: 'health-p1',
        title: 'Toilet Facilities in Vanni Area',
        date: 'Completed 2024',
        location: 'Vanni Area',
        image: HEALTH_IMG,
        description: 'Constructed 50 new toilet facilities and renovated 25 existing structures to improve sanitation.'
      }
    ]
  }
};

const ProjectCard = ({ project, isPast }) => (
  <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-slate-200 dark:border-slate-700 flex flex-col h-full">
    <div className="h-48 overflow-hidden relative">
      <img
        src={project.image}
        alt={project.title}
        className={`w-full h-full object-cover transition-transform duration-500 hover:scale-105 ${isPast ? 'grayscale-[30%]' : ''}`}
      />
      <div className="absolute top-4 right-4">
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shadow-sm backdrop-blur-md ${isPast
            ? 'bg-slate-100/90 text-slate-700 border border-slate-200 dark:bg-slate-800/90 dark:text-slate-300 dark:border-slate-600'
            : 'bg-emerald-100/90 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/90 dark:text-emerald-300 dark:border-emerald-800'
          }`}>
          {isPast ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
          {isPast ? 'Completed' : 'Active'}
        </span>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
        {project.title}
      </h3>
      <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {project.date}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {project.location}
        </span>
      </div>
      <p className="text-slate-600 dark:text-slate-300 mb-6 flex-grow line-clamp-3">
        {project.description}
      </p>
      <button className="mt-auto w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-indigo-600 dark:text-indigo-400 font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
        Read Full Report
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </div>
);

const CategorySection = ({ categoryKey }) => {
  const data = categoryData[categoryKey];

  if (!data) return <div>Category not found</div>;

  return (
    <div className="min-h-screen pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Category Header */}
      <section className="bg-indigo-50 dark:bg-slate-800/50 py-16 lg:py-24 border-b border-indigo-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            {data.title}
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400">
            {data.description}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {/* Current Projects Section */}
        {data.current && data.current.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Current Projects</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.current.map((project) => (
                <ProjectCard key={project.id} project={project} isPast={false} />
              ))}
            </div>
          </section>
        )}

        {/* Past Projects Section */}
        {data.past && data.past.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-8 bg-slate-400 rounded-full"></div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Past Projects</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.past.map((project) => (
                <ProjectCard key={project.id} project={project} isPast={true} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default function Projects() {
  const location = useLocation();

  const navItems = [
    { name: 'Frontline Medical Support', path: '/projects/medical' },
    { name: 'Educational Programmes', path: '/projects/education' },
    { name: 'Community Health Programme', path: '/projects/health' }
  ];

  // A simple home view for the base /projects route
  

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 font-sans">
      {/* Navigation Sub-menu */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex overflow-x-auto py-4 hide-scrollbar">
            <ul className="flex space-x-1 sm:space-x-4 mx-auto min-w-max">
              {navItems.map((item) => {
                const isActive = location.pathname.includes(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${isActive
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                        }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <main>
        <Routes>
          {/* <Route path="/" element={<ProjectsOverview />} /> */}
          <Route path="/*" element={<CategorySection categoryKey="frontline-medical" />} />
          <Route path="/education" element={<CategorySection categoryKey="educational-programmes" />} />
          <Route path="/health" element={<CategorySection categoryKey="community-health" />} />
        </Routes>
      </main>

      {/* Global Styles for hide-scrollbar */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}