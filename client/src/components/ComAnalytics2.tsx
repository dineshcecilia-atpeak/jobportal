import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ComAnalytics2: React.FC = () => {
  const jobStats = [
    { title: 'Frontend Developer', applications: 120, shortlisted: 45, selected: 12 },
    { title: 'React Engineer', applications: 98, shortlisted: 35, selected: 10 },
    { title: 'QA Analyst', applications: 85, shortlisted: 30, selected: 8 },
  ];

  const interviews = [
    {
      candidate: 'Nikita Roy',
      role: 'Frontend Developer',
      time: '2025-06-28T14:00:00',
      meetLink: 'https://meet.google.com/abc-defg-hij',
    },
    {
      candidate: 'Rahul Sharma',
      role: 'Frontend Developer',
      time: '2025-06-28T16:00:00',
      meetLink: 'https://meet.google.com/rahul-frontend',
    },
    {
      candidate: 'Anjali Kapoor',
      role: 'Frontend Developer',
      time: '2025-06-29T10:00:00',
      meetLink: 'https://meet.google.com/anjali-kapoor',
    },
  ];

  const [selectedJob, setSelectedJob] = useState<string>(jobStats[0].title);

  const filteredStats = jobStats.find(job => job.title === selectedJob);
  const filteredInterviews = interviews.filter(i => i.role === selectedJob);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  const JobBarChart = ({ title, applications, shortlisted, selected }: any) => {
    const chartRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      if (!chartRef.current) return;
      const chart = new Chart(chartRef.current, {
        type: 'bar',
        data: {
          labels: ['Applications', 'Shortlisted', 'Selected'],
          datasets: [
            {
              label: title,
              data: [applications, shortlisted, selected],
              backgroundColor: ['#5aa8d6', '#0097b2', '#079669'],
              borderRadius: 8,
              barPercentage: 0.5,
              categoryPercentage: 0.5,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (context) =>
                  `${context.dataset.label}: ${context.parsed.y}`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 20,
              },
            },
          },
        },
      });
      return () => chart.destroy();
    }, [applications, shortlisted, selected, title]);

    return (
      <div className="bg-white shadow-md rounded-xl p-6 w-full" data-aos="zoom-in-right">
        <h4 className="font-semibold text-lg mb-4">{title} – Overview</h4>
        <canvas ref={chartRef} height={180} />
      </div>
    );
  };

  const InterviewBox = () => (
    <div className="bg-white rounded-xl shadow-md p-6 w-full" data-aos="zoom-in-left">
      <h3 className="text-lg font-semibold mb-4">Scheduled Interviews</h3>
      <ul className="space-y-3">
        {filteredInterviews.length > 0 ? (
          filteredInterviews.map((i, idx) => (
            <li
              key={idx}
              className="flex flex-col md:flex-row justify-between md:items-center border-b pb-3"
            >
              <div>
                <p className="font-medium">{i.candidate}</p>
                <p className="text-sm text-gray-600">
                  {i.role} – {new Date(i.time).toLocaleString()}
                </p>
              </div>
              <a
                href={i.meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 md:mt-0 inline-block bg-[#e09040] text-white text-sm px-4 py-1.5 rounded hover:bg-[#c97720]"
              >
                Start Meet
              </a>
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-sm">
            No interviews scheduled for this job.
          </p>
        )}
      </ul>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <header className="py-3" data-aos="fade-down">
       
      </header>

      <main className="flex-grow container mx-auto p-12 pb-1">
        {/* Job Dropdown */}
        <div className="mb-8 max-w-sm">
          <label
            htmlFor="jobFilter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Select Job Role
          </label>
          <select
            id="jobFilter"
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="border border-gray-300 rounded-md p-2 w-full"
          >
            {jobStats.map((job, idx) => (
              <option key={idx} value={job.title}>
                {job.title}
              </option>
            ))}
          </select>
        </div>

        {/* Chart + Interview Section with Matching Margin */}
        <div className="flex flex-col lg:flex-row gap-6">
          {filteredStats && <JobBarChart {...filteredStats} />}
          <InterviewBox />
        </div>
      </main>
    </div>
  );
};

export default ComAnalytics2;
