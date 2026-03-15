import React from 'react';
import './latestPosts.css';

const LatestPosts = () => {
  const posts = [
    {
      id: 1,
      type: 'Marketing',
      icon: '🎙️ Podcast',
      date: 'September 4, 2020',
      duration: '36 min',
      title: 'What is traffic arbitrage and does it really make money?',
      desc: 'Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim locus, purus gravida...',
      linkText: 'Listen',
      img: '/blog1.png',
      color: '#03CEA4' // Yashil teg uchun
    },
    {
      id: 2,
      type: 'Management',
      icon: '🎬 Video',
      date: 'August 25, 2020',
      duration: '45 min',
      title: 'What to do and who to talk to if you want to get feedback on the product',
      desc: 'Neque, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi...',
      linkText: 'Watch',
      img: '/blog2.png',
      color: '#5A87FC' // Ko'k teg uchun
    },
    {
      id: 3,
      type: 'Design',
      icon: '📄 Article',
      date: 'August 8, 2020',
      title: 'Should you choose a creative profession if you are attracted to creativity?',
      desc: 'Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...',
      linkText: 'Read',
      img: '/blog3.png',
      color: '#F89828' // To'q sariq teg uchun
    }
  ];

  return (
    <section className="latest-posts section-padding">
      <div className="container">
        <div className="section-header">
          <div className="header-text">
            <span className="subtitle">Our blog</span>
            <h2 className="title">Latest posts</h2>
          </div>
          <button className="btn-gradient">Go to blog</button>
        </div>

        <div className="posts-grid">
          {posts.map(post => (
            <article key={post.id} className="post-card">
              <div className="post-img-wrapper">
                <img src={post.img} alt={post.title} className="post-img" />
                <span className="post-badge">{post.icon}</span>
              </div>
              <div className="post-info">
                <div className="post-meta">
                  <span className="post-type" style={{color: post.color}}>{post.type}</span>
                  <span className="meta-divider">|</span>
                  <span className="post-date">📅 {post.date}</span>
                  {post.duration && (
                    <>
                      <span className="meta-divider">|</span>
                      <span className="post-duration">⏱️ {post.duration}</span>
                    </>
                  )}
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-excerpt">{post.desc}</p>
                <a href="#!" className="post-link">
                  {post.linkText} <span className="arrow">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;