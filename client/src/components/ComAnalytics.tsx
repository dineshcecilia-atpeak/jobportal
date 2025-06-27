import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ComAnalytics: React.FC = () => {
  const applicationsChartRef = useRef<HTMLCanvasElement>(null);
  const genderChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });

    if (!applicationsChartRef.current || !genderChartRef.current) return;

    const applicationsChart = new Chart(applicationsChartRef.current, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          {
            label: 'Applications',
            data: [85, 95, 115, 130, 145, 155, 135, 125, 110, 100, 90, 80],
            backgroundColor: '#5aa8d6',
          },
          {
            label: 'Shortlisted',
            data: [25, 28, 32, 35, 38, 42, 36, 32, 28, 25, 22, 20],
            backgroundColor: '#0097b2',
          },
          {
            label: 'Selected',
            data: [5, 6, 8, 9, 10, 12, 10, 9, 8, 6, 5, 4],
            backgroundColor: '#079669',
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
        },
      },
    });

    const genderChart = new Chart(genderChartRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Male', 'Female', 'Other/Prefer not to say'],
        datasets: [
          {
            data: [58, 37, 5],
            backgroundColor: ['#5aa8d6', '#e09040', '#3d4164'],
            borderColor: '#fff',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
        },
      },
    });

    return () => {
      applicationsChart.destroy();
      genderChart.destroy();
    };
  }, []);

  const SideSection = () => {
    const data = {
      jobs: ['Frontend Developer', 'React Engineer', 'QA Analyst'],
      shortlisted: ['Amit Sharma', 'Sneha Iyer', 'Rajiv Kumar'],
      selected: ['Nikita Roy', 'Suresh Menon'],
    };

    const Card = ({ title, items }: { title: string; items: string[] }) => (
      <div className="bg-white shadow-md rounded-xl p-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <ul className="text-sm text-gray-700 space-y-1">
          {items.slice(0, 3).map((item, index) => (
            <li key={index} className="truncate">• {item}</li>
          ))}
        </ul>
        <div className="mt-1">
          <span
            className="text-xs text-[#e09040] cursor-pointer hover:text-[#b86d2e] active:text-[#a25923]"
          >
            View More
          </span>
        </div>
      </div>
    );

    return (
      <aside className="w-full lg:max-w-xs mt-10 lg:mt-0">
        <Card title="Recent Jobs Posted" items={data.jobs} />
        <Card title="Recent Shortlisted Candidates" items={data.shortlisted} />
        <Card title="Recent Selected Candidates" items={data.selected} />
      </aside>
    );
  };


  return (

    <div className="min-h-screen bg-white font-sans flex flex-col overflow-hidden">

      <main className="flex-grow container mx-auto px-12 pt-12 pb-0.5">
        <header className="py-3" data-aos="fade-down">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-[#e09040] mb-4 md:mb-0">General Report</h2>
          </div><br></br>

        </header>
        {/* Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Applications */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#e09040]" data-aos="fade-up">
            <h3 className="text-gray-500 text-sm font-medium">Total Applications</h3>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-bold">1,284</span>
              <span className="text-green-500 flex items-center">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                12%
              </span>
            </div>
          </div>

          {/* Shortlisted */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#0097b2]" data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-gray-500 text-sm font-medium">Shortlisted</h3>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-bold">348</span>
              <span className="text-green-500 flex items-center">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                8%
              </span>
            </div>
          </div>

          {/* Selected */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#079669]" data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-gray-500 text-sm font-medium">Selected</h3>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-bold">112</span>
              <span className="text-red-500 flex items-center">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                </svg>
                3%
              </span>
            </div>
          </div>

          {/* Active Jobs */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#5aa8d6]" data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-gray-500 text-sm font-medium">Active Jobs</h3>
            <div className="flex justify-between items-end mt-2">
              <span className="text-3xl font-bold">24</span>
              <span className="text-green-500 flex items-center">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                5%
              </span>
            </div>
          </div>
        </section>

        {/* Charts + Side Panel */}
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6" data-aos="zoom-in-right">
              <h3 className="text-lg font-semibold mb-4">Applications Overview</h3>
              <canvas ref={applicationsChartRef} height="300" />
            </div>
            <div className="bg-white rounded-xl shadow-md p-6" data-aos="zoom-in-left">
              <h3 className="text-lg font-semibold mb-4">Gender Ratio in Applications</h3>
              <canvas ref={genderChartRef} height="300" />
            </div>
          </div>
          <SideSection />
        </div>
      </main>
    </div>
  );
};

export default ComAnalytics;
