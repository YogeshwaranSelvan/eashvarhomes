import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import { slideUpVariants, zoomInVariants } from "./animation";


const projectData = {
  1: {
    title: "Project 1",
    images: ["/src/assets/project1-1.jpg", "/src/assets/project1-2.jpg", "/src/assets/project1-3.jpg", "/src/assets/project1-4.jpg"],
    description: `This is a modern architectural design focused on elegance and simplicity. 
    It highlights sustainability and efficient use of space, making it both luxurious and practical. 
    With its thoughtful design, the project emphasizes natural lighting, eco-friendly construction, 
    and an aesthetic balance that enhances both comfort and sophistication.`
  },
  2: {
    title: "Project 2",
    images: ["/src/assets/project2-1.jpg", "/src/assets/project2-2.jpg", "/src/assets/project2-3.jpg", "/src/assets/project2-4.jpg"],
    description: `A stylish home with contemporary features and natural lighting. 
    It is designed with a perfect balance between modernity and tradition, 
    offering a warm and inviting environment. 
    Spacious interiors, elegant exteriors, and an efficient layout 
    make it an excellent example of modern housing.`
  }
  // Add data for other projects similarly
};
const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectData[id];

  if (!project) {
    return <div className="text-center text-white py-20">Project not found</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <section className="flex-grow bg-[#0f172a] text-white flex items-center justify-center px-6 md:px-12 py-10">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left - 2x2 Image Grid */}
          <motion.div
            variants={zoomInVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {project.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${project.title} ${index + 1}`}
                className="w-full h-32 sm:h-40 md:h-44 lg:h-48 object-cover rounded-lg shadow-md"
              />
            ))}
          </motion.div>

          {/* Right - Description */}
          <motion.div
            variants={slideUpVariants}
            initial="hidden"
            animate="visible"
            className="text-base sm:text-lg text-gray-300 leading-relaxed"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-500 mb-6">
              {project.title}
            </h1>
            <p>{project.description}</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetails;
