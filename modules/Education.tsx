import React from 'react';
import { PlayCircle, Clock } from 'lucide-react';
import { Course } from '../types';

const COURSES: Course[] = [
  { id: '1', title: 'Mastering Sales Psychology', thumbnail: 'https://picsum.photos/400/225?random=1', duration: '45m', category: 'Sales', progress: 80 },
  { id: '2', title: 'Advanced Lead Scoring', thumbnail: 'https://picsum.photos/400/225?random=2', duration: '30m', category: 'Strategy', progress: 15 },
  { id: '3', title: 'Email Copywriting 101', thumbnail: 'https://picsum.photos/400/225?random=3', duration: '1h 15m', category: 'Marketing', progress: 0 },
  { id: '4', title: 'CRM Automation Mastery', thumbnail: 'https://picsum.photos/400/225?random=4', duration: '55m', category: 'Technical', progress: 0 },
  { id: '5', title: 'Building High-Convert Landing Pages', thumbnail: 'https://picsum.photos/400/225?random=5', duration: '40m', category: 'Design', progress: 0 },
  { id: '6', title: 'Closing High Ticket Deals', thumbnail: 'https://picsum.photos/400/225?random=6', duration: '1h', category: 'Sales', progress: 0 },
];

export const Education: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Academy</h1>
        <p className="text-slate-500 mt-1">Level up your skills with premium courses and certifications.</p>
      </div>

      <div className="mb-12">
        <div className="relative w-full h-[360px] rounded-2xl overflow-hidden group cursor-pointer shadow-sm border border-slate-200">
            <img src="https://picsum.photos/1200/500?grayscale" alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-10 max-w-2xl text-white">
                <span className="bg-violet-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider mb-4 inline-block shadow-lg shadow-violet-900/20 border border-violet-500/50">New Release</span>
                <h2 className="text-4xl font-bold mb-4 leading-tight tracking-tight">The Art of Negotiation</h2>
                <p className="text-slate-200 mb-8 text-lg leading-relaxed max-w-lg">Learn the subtle psychological triggers that close deals 3x faster without being pushy.</p>
                <button className="bg-white text-slate-900 px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-lg">
                    <PlayCircle size={20} className="fill-slate-900 text-slate-900" />
                    Start Watching
                </button>
            </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
         <h3 className="text-xl font-bold text-slate-900 tracking-tight">Continue Learning</h3>
         <button className="text-sm font-medium text-violet-600 hover:text-violet-700">View All</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {COURSES.map(course => (
            <div key={course.id} className="group cursor-pointer flex flex-col">
                <div className="relative rounded-xl overflow-hidden mb-4 aspect-video shadow-sm border border-slate-100">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                           <PlayCircle className="text-white fill-white/20 w-8 h-8" />
                        </div>
                    </div>
                    {course.progress > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800/50">
                            <div className="h-full bg-violet-500" style={{ width: `${course.progress}%` }}></div>
                        </div>
                    )}
                </div>
                <h4 className="font-bold text-slate-900 leading-snug mb-2 group-hover:text-violet-600 transition-colors">{course.title}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mt-auto">
                    <span className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-md"><Clock size={12} /> {course.duration}</span>
                    <span className="px-2 py-1 rounded-md border border-slate-200">{course.category}</span>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};