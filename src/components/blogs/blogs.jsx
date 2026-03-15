import React from 'react';
import Bosh1 from './bosh1/bosh1';
import Bosh2 from './bosh2/bosh2';
import Bosh3 from './bosh3/bosh3';


const Blogs = () => {
  return (
    <div className="blogs-page">
      {/* Sahifa sarlavhasi va filtrlar */}
      <Bosh1 />
      
      {/* Blog postlar gridi */}
      <Bosh2 />
      {/* 3 bolim */}
      <Bosh3/>
    </div>
  );
};

export default Blogs;