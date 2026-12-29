import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import SectionTitle from "../../components/section/SectionTitle";
import siteConfig from "../../config/siteConfig";
import PressCard from "./PressCard";
import PressLinksSection from "./PressLinksSection";
import ModalVideo from "./ModalVideo";

const PRESS_TITLE_KEYS = {
  2: "press.items.greenWorkplace",
};

const PressSection = () => {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleCardClick = (video) => {
    setSelectedVideo(video);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedVideo(null);
  };

  const sectionTitle = t("press.title", siteConfig.PRESS_DATA_APP.TITLE);

  return (
    <section id="basinda-yesil-isyeri" aria-label={sectionTitle} className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-2 bg-gray-50">
      <SectionTitle
        title={sectionTitle}
        subtitle={t("press.subtitle", siteConfig.PRESS_DATA_APP.SUBTITLE)}
      />

      {/* Video container */}
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.PRESS_DATA.map((item) => {
            const titleKey = PRESS_TITLE_KEYS[item.id];
            const itemTitle = titleKey ? t(titleKey, item.title) : item.title;

            return (
              <PressCard
                key={item.id}
                name={itemTitle}
                video={item.video}
                onClick={() => handleCardClick(item.video)}
              />
            );
          })}
        </div>
        <PressLinksSection />
      </div>

      {modalOpen && selectedVideo && (
        <ModalVideo src={selectedVideo} onClose={handleClose} />
      )}
    </section>
  );
};

export default PressSection;
