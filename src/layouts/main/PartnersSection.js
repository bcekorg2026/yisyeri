import React from "react";
import { useTranslation } from "react-i18next";
import { usePartners } from "../../hooks/UsePartners";
import SectionTitle from "../../components/section/SectionTitle";
import StoryCardContainer from "../../components/section/StoryCardContainer";
import StatusMessage from "../../components/status/StatusMessage";
import siteConfig from "../../config/siteConfig";

const PartnersSection = () => {
  const { t } = useTranslation();
  const { partners, loading, error } = usePartners(1, 10);
  const hasPartners = partners && partners.length > 0;
  const showContent = !loading && !error && hasPartners;

  return (
    <section>
      <SectionTitle
        title={t("partners.pageTitle", siteConfig.PARTNERS.SECTION_TITLE)}
        subtitle={t("partners.sectionSubtitle", siteConfig.PARTNERS.SITE_DESCRIPTION)}
      />
      
      <StatusMessage
        loading={loading}
        error={error}
        data={hasPartners ? partners : null}
        emptyMessage={t("partners.emptySection", "Firmalar bulunamadı...")}
        
      />

      {showContent && <StoryCardContainer partners={partners} />}
    </section>
  );
};

export default PartnersSection;