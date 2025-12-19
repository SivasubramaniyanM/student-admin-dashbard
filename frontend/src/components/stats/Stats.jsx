import React from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import './stats.css'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const StatisticsPage = () => {
  // Sample statistics data
  const stats = {
    totalStudents: 200,
    attendance: "85%",
    avgGrade: "B+",
    topPerformers: 25,
  };

  // Bar chart data
  const barChartData = {
    labels: ["Math", "Science", "English", "History", "Art"],
    datasets: [
      {
        label: "Average Marks",
        data: [75, 85, 90, 80, 70],
        backgroundColor: ["#4caf50", "#2196f3", "#ff9800", "#e91e63", "#9c27b0"],
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "bottom" },
      tooltip: { enabled: true },
    },
    scales: {
      x: { title: { display: true, text: "Subjects" } },
      y: { title: { display: true, text: "Marks" }, beginAtZero: true },
    },
  };

  // Pie chart data
  const pieChartData = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [85, 15], // Attendance percentages
        backgroundColor: ["#4caf50", "#f44336"],
        hoverBackgroundColor: ["#66bb6a", "#ef5350"],
      },
    ],
  };

  // Line chart data
  const lineChartData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
    datasets: [
      {
        label: "Attendance Percentage",
        data: [80, 85, 87, 84, 86],
        borderColor: "#2196f3",
        backgroundColor: "rgba(33, 150, 243, 0.2)",
        tension: 0.4,
        pointBackgroundColor: "#2196f3",
        fill: true,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" },
    },
    scales: {
      x: { title: { display: true, text: "Weeks" } },
      y: { title: { display: true, text: "Attendance (%)" }, beginAtZero: true },
    },
  };

  return (
    <div className="statistics-page">
       <h1>Student Statistics</h1>
      <div className="stats-summary">
       
        {Object.entries(stats).map(([key, value]) => (
          <div className="stat-card" key={key}>
            <h3>{key.replace(/([A-Z])/g, " $1").toUpperCase()}</h3>
            <p>{value}</p>
          </div>
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h2>Subject-Wise Average Marks</h2>
          <Bar data={barChartData} options={barChartOptions} class1 />
        </div>

        <div className="chart-container">
          <h2>Attendance Breakdown</h2>
          <Pie data={pieChartData} class />
        </div>

        <div className="chart-container">
          <h2>Weekly Attendance Trend</h2>
          <Line data={lineChartData} options={lineChartOptions} />
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;
