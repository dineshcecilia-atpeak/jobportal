import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../index.css'; // <- ensure Tailwind is imported

interface Review {
  name: string;
  location: string;
  rating: number;
  summary: string;
  detail: string;
  date: string;
  status: 'APPROVED' | 'PENDING';
  image: string;
}

const reviews: Review[] = [
  {
    name: 'Harshil',
    location: 'San Jose, CA',
    rating: 5,
    summary: 'Loved working at this company!',
    detail:
      'Great workplace, great people to work with. Learning a lot. The company culture is very supportive and encourages professional growth.',
    date: 'Mon, 20 Dec 2021',
    status: 'PENDING',
    image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7a865df7-6f34-4797-9bb5-096d25536573.png'
  },
  {
    name: 'Aisha',
    location: 'New York, NY',
    rating: 4,
    summary: 'Nice team and flexible hours.',
    detail:
      'The environment was friendly, and my team was very supportive. Work-life balance was maintained. Some projects needed better planning though.',
    date: 'Wed, 12 Jan 2022',
    status: 'APPROVED',
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    name: 'Karan',
    location: 'Bangalore, IN',
    rating: 3,
    summary: 'Average experience overall.',
    detail:
      'Some departments were very slow to respond. Management was okay. Needs more structure in team workflows and onboarding.',
    date: 'Fri, 18 Feb 2022',
    status: 'PENDING',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  }
];

const ReviewDashboard: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(1);
  const [filter, setFilter] = useState<'ALL' | 'APPROVED' | 'PENDING'>('ALL');

  useEffect(() => {
    setVisibleCount(1);
  }, [filter]);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const filteredReviews = filter === 'ALL' ? reviews : reviews.filter(r => r.status === filter);
  const visibleReviews = filteredReviews.slice(0, visibleCount);

  const showMore = () => {
    setVisibleCount(prev => Math.min(prev + 1, filteredReviews.length));
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8" data-aos="fade-down">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4 md:mb-0">User Reviews</h2>
          <div className="flex items-center space-x-4">
            <select
              className="bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'ALL' | 'APPROVED' | 'PENDING')}
            >
              <option value="ALL">All Reviews</option>
              <option value="APPROVED">Approved</option>
              <option value="PENDING">Pending</option>
            </select>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total Reviews" value="124" />
          <StatCard title="Average Rating" value="4.8" stars />
          <StatCard title="Approval Rate" value="92%" />
        </div>

        {/* Review Cards */}
        <div className="space-y-6">
          {visibleReviews.map((review, index) => (
            <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <ReviewCard {...review} />
            </div>
          ))}
        </div>

        {/* View More Button */}
        {visibleCount < filteredReviews.length && (
          <div className="flex justify-center mt-6" data-aos="zoom-in">
            <button
              onClick={showMore}
              className="px-5 py-2 !bg-orange-500 hover:bg-orange-600 text-white rounded-md font-medium transition duration-300"
            >
              View More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewDashboard;

// ---------------------------------------------
// Helper: Stat Card Component
// ---------------------------------------------
const StatCard = ({
  title,
  value,
  stars = false
}: {
  title: string;
  value: string;
  stars?: boolean;
}) => (
  <div className="bg-white rounded-lg shadow p-6">
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    {stars ? (
      <div className="flex items-center">
        <div className="text-2xl text-yellow-400 mr-2">★★★★★</div>
        <span className="text-2xl font-bold text-gray-900">{value}</span>
      </div>
    ) : (
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    )}
  </div>
);

// ---------------------------------------------
// Helper: Review Card Component
// ---------------------------------------------
const ReviewCard = ({
  name,
  location,
  rating,
  summary,
  detail,
  date,
  status,
  image
}: Review) => {
  const stars = '★★★★★☆☆☆☆☆'.slice(5 - rating, 10 - rating);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-lg transition duration-300">
      <div className="p-6">
        {/* Top Bar */}
        <div className="flex flex-wrap md:flex-nowrap justify-between items-center mb-4 gap-2">
          <div className="flex items-center gap-3">
            <div className="text-2xl text-yellow-400">{stars.slice(0, 5)}</div>
            <span className="text-gray-800 font-bold">{rating}.0/5.0</span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              status === 'APPROVED'
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {status}
            </span>
          </div>
          <div className="text-gray-500 text-sm whitespace-nowrap">
            Reviewed on <span className="font-medium">{date}</span>
          </div>
        </div>

        {/* User Info */}
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
            <img
              src={image}
              alt={`Reviewer ${name}`}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{name}</h3>
            <p className="text-gray-500 text-sm">{location}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2">Feedback Summary:</h4>
          <blockquote className="bg-gray-50 p-4 rounded-md italic">"{summary}"</blockquote>
        </div>

        {/* Detail */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Detailed Comments:</h4>
          <p className="text-gray-700">{detail}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-3 flex justify-between items-center">
        <button className="text-blue-600 hover:text-blue-800 font-medium">View Full Review</button>
        <div className="text-gray-500 text-sm">
          Showing <span className="font-medium">1</span> of <span className="font-medium">1</span>
        </div>
      </div>
    </div>
  );
};
