import React from 'react';
import './Courses.css';
import img1 from '../assets/course-img1.png';
import img2 from '../assets/uiux.jpg';
import img3 from '../assets/reactnative.png';
import img4 from '../assets/marketing.png';
import img5 from '../assets/python.jpg';
import img6 from '../assets/datascience.jpg';
import img7 from '../assets/Flutter.jpg';
import img8 from '../assets/digitalmarketing.jpg';

const Courses = () => {
  const courseData = [
    {
      category: 'Development',
      title: 'Full Stack Web Development',
      progress: 32,
      creator: 'Albert James',
      rating: 4.9,
      reviews: '12k',
      image: img1,
    },
    {
      category: 'Design',
      title: 'UI/UX Design Course',
      progress: 20,
      creator: 'Albert James',
      rating: 4.9,
      reviews: '12k',
      image: img2,
    },
    {
      category: 'Frontend',
      title: 'React Native Course',
      progress: 45,
      creator: 'Albert James',
      rating: 4.9,
      reviews: '12k',
      image: img3,
    },
    {
      category: 'Marketing',
      title: 'SEO Expert A To Z Course',
      progress: 10,
      creator: 'Albert James',
      rating: 4.9,
      reviews: '12k',
      image: img4,
    },
    {
      category: 'Programming',
      title: 'Python for Beginners',
      progress: 50,
      creator: 'Sophia Taylor',
      rating: 4.8,
      reviews: '8k',
      image: img5,
    },
    {
      category: 'Data Science',
      title: 'Data Science Bootcamp',
      progress: 70,
      creator: 'Michael Brown',
      rating: 4.7,
      reviews: '5k',
      image: img6,
    },
    {
      category: 'Mobile Apps',
      title: 'Flutter Development',
      progress: 35,
      creator: 'Emily Johnson',
      rating: 4.6,
      reviews: '10k',
      image: img7,
    },
    {
      category: 'Business',
      title: 'Digital Marketing 101',
      progress: 25,
      creator: 'John Doe',
      rating: 4.8,
      reviews: '7k',
      image: img8,
    },
  ];

  return (
    <div className="courses-container">
      <div className="courses-tabs">
        <button className="tab active">Ongoing (08)</button>
        <button className="tab">Completed (10)</button>
        <button className="tab">Saved (12)</button>
        <button className="tab">Favorite (25)</button>
      </div>
      <div className="courses-list">
        {courseData.map((course, index) => (
          <div className="course-card" key={index}>
            <div className="image-container">
              <img src={course.image} alt={course.title} className="course-image" />
            </div>
            <div className="course-category">{course.category}</div>
            <h3 className="course-title">{course.title}</h3>
            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="creator">
              Created by <span>{course.creator}</span>
            </p>
            <p className="rating">
              <span>⭐ {course.rating}</span> ({course.reviews})
            </p>
            <button className="continue-btn">Continue Watching</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
