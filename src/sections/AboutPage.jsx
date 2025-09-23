import React from "react";
import { motion } from "framer-motion";
import { useEffect } from "react";

import Header from "./Header";
import Footer from "./Footer";
import { slideUpVariants, zoomInVariants } from "./animation";

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Content */}
      <main className="flex-grow bg-white px-6 md:px-20 py-10 text-center">
        {/* Company Logo */}
        <motion.div
          variants={zoomInVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-6"
        >
          <img
            src="/src/assets/logo.jpg" // <-- replace with your actual logo path
            alt="Company Logo"
            className="w-28 md:w-40"
          />
        </motion.div>

        {/* About Us Heading */}
        <motion.h1
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          ABOUT US
        </motion.h1>

        {/* About Us Text */}
        <motion.p
          variants={slideUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-screen-lg mx-auto text-center"
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet dolore architecto nisi at sed quidem praesentium, repellat tenetur dolorum, fuga sapiente suscipit magnam. Aspernatur consequuntur ratione alias voluptate incidunt odio vel harum repellat, corrupti omnis autem quidem vero quas doloribus doloremque repudiandae nihil! Ea quo recusandae magni iure deleniti nisi illum eligendi, laboriosam et possimus omnis, fuga blanditiis totam minima praesentium minus dolor error voluptas enim provident in vero eum. Dolore mollitia voluptatibus possimus soluta in ad exercitationem tenetur pariatur blanditiis voluptatum commodi, repudiandae id quibusdam est natus ducimus esse odit, deleniti atque corrupti, veniam autem aperiam minima itaque. Alias commodi magni rerum? In, ducimus quisquam. Sint voluptatem, numquam quos ipsum laboriosam suscipit iure hic quam possimus maiores voluptas et amet alias, exercitationem velit adipisci odit? Doloribus adipisci est enim veniam natus obcaecati quibusdam impedit distinctio inventore dolorem repellendus nobis sed minima debitis, beatae corrupti. Corrupti nam minima mollitia quisquam! Maiores nobis est nesciunt sit, inventore itaque dolore voluptatem quo veniam, tempora eveniet nostrum molestiae. Praesentium doloribus hic est. Molestias, perferendis quos sint animi tenetur laudantium quasi porro in similique cumque, saepe sed voluptas ipsum nostrum optio eius dolorum reprehenderit quas dolor autem, ut architecto molestiae. Nemo perferendis ipsa ad voluptatum libero et dolorum maxime, fuga a. Nam porro dolor pariatur eaque sit odit fugit saepe, beatae autem. Libero, modi obcaecati dicta animi cumque fugiat quaerat, aperiam eius qui earum non accusamus corrupti? Similique dolores obcaecati, corrupti esse dolor consequuntur rerum. Nobis, quia. Dolorum consequatur cum ipsum itaque id. Repellendus iure exercitationem error, odit corporis quam enim saepe commodi similique itaque velit tenetur nulla doloremque aliquam veritatis, consequatur, nostrum eveniet? Corporis debitis error, quam fugit eius dolorem nisi vitae doloribus mollitia et fuga dolore quasi. At qui similique modi nemo velit quam, distinctio tempora porro sapiente facilis animi incidunt odit delectus fugit numquam perferendis dolor iste amet commodi, laborum dignissimos, iure totam blanditiis dolore. Dignissimos at harum maiores modi nemo porro quae, nobis fuga earum aut corporis eum dolor voluptate aperiam cum impedit. Voluptate quis ipsum beatae sapiente labore maxime vel eligendi illo, adipisci laboriosam! Repellat illo corporis est quod sint dolores distinctio dolorem voluptatibus molestiae, rerum laborum, quaerat facere dolorum nulla officiis repudiandae sequi? Aliquid, nihil. Ipsum, totam! Suscipit amet consequatur beatae nihil asperiores exercitationem totam ipsa animi quia. Quae dolore aliquid quas illum quidem molestias minus impedit repudiandae amet neque. Error soluta quam molestias tenetur, ab laborum. Illum?
        </motion.p>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutPage;
