import Page1 from './page1/page1'; // Kurslar
import Page2 from './page2/page2'; // Testimonials (Karusel)
import Page3 from './page3/page3'; // Certificate (Sertifikat)
import Page4 from './page4/page4';
const ParentPage = () => {
  return (
    <div className="parent-page-wrapper">
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
    </div>
  );
};

export default ParentPage;