import React from "react";
import { useTranslation } from "react-i18next";
import Layout from "../layouts/Layout";

import siteConfig from "../config/siteConfig";
import PageTitle from "../components/pageCards/PageTitle";

  
  const { BRAND, LOGOS } = siteConfig;

const LOGO_ALT_KEYS = {
  1: { key: "brand.logoAlt", fallback: "Yeşil İşyeri Logosu" },
  2: { key: "brand.certificateAlt", fallback: "Marka Tescil Belgesi" },
};

const Logomuz = () => {
  const { t } = useTranslation();

  return (
    <Layout>
   <div className="max-w-7xl mx-auto px-4 py-16 mt-16">
        {/* Title */}
        <PageTitle 
          title={t("brand.pageTitle", BRAND.TITLE)}
          subtitle={t("brand.pageDescription", BRAND.DESCRIPTION)}
        />

       
        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/*</div><div className="h-full flex flex-col justify-center">*/}
          {LOGOS.map((item) => {
            const altConfig = LOGO_ALT_KEYS[item.id];
            const altText = item.TITLE || (altConfig ? t(altConfig.key, altConfig.fallback) : "");

            return (
              <div key={item.id} className="border rounded-xl shadow p-4 text-center">
                <h2 className="text-lg font-semibold mb-4">{item.TITLE}</h2>
                <img
                  src={item.IMAGE}
                  alt={altText}
                  className="mx-auto max-h-64 object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Logomuz;
