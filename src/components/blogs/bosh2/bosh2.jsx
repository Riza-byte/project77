import React from 'react';
import './bosh2.css';

const Bosh2 = () => {
  const blogPosts = [
    // 1-qator (3 ta card) - s1, s2, s3 rasmlari
    { id: 1, type: 'Podcast', category: 'Marketing', title: 'What is traffic arbitrage...', img: '/s1.png', link: 'Listen' },
    { id: 2, type: 'Article', category: 'Development', title: 'How to choose the first...', img: '/s2.png', link: 'Read' },
    { id: 3, type: 'Video', category: 'Design', title: 'Should you choose a creative...', img: '/s3.png', link: 'Watch' },
    
    // 2-qator (2 ta KATTA card) - s4 va s5 rasmlari
    { id: 4, type: 'Article', category: 'HR & Recruiting', title: 'HR statistics: job search, interviews...', img: '/s4.png', link: 'Read', isWide: true },
    { id: 5, type: 'Video', category: 'Management', title: 'What to do and who to talk to...', img: '/s5.png', link: 'Watch', isWide: true },
    
    // 3-qator (3 ta card) - s6, s7, s8 rasmlari
    { id: 6, type: 'Podcast', category: 'Design', title: 'What are color profiles...', img: '/s6.png', link: 'Listen' },
    { id: 7, type: 'Video', category: 'Management', title: 'Startup: how to build a team...', img: '/s7.png', link: 'Watch' },
    { id: 8, type: 'Article', category: 'Marketing', title: 'How to get customers to love...', img: '/s8.png', link: 'Read' }
  ];

  return (
    <section className="bosh2-section">
      <div className="bosh2-container">
        <div className="bosh2-grid">
          {blogPosts.map((post) => (
            <div key={post.id} className={`bosh2-card ${post.isWide ? 'wide-card' : ''}`}>
              <div className="bosh2-img-box">
              
                <img src={post.img} alt={post.title} />
                <span className="bosh2-badge">{post.type}</span>
              </div>
              <div className="bosh2-info">
                <p className="bosh2-meta">{post.category} | {post.date || 'Sept 4, 2020'}</p>
                <h3 className="bosh2-title">{post.title}</h3>
                <a href="#!" className="bosh2-btn">
                  {post.link} <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination qismi */}
        <div className="bosh2-pagination">
          <span className="page active">1</span>
          <span className="page">2</span>
          <span className="page">3</span>
          <span className="page">4</span>
          <span className="page next">→</span>
        </div>
      </div>
    </section>
  );
};

export default Bosh2;