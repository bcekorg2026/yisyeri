import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import siteConfig from '../../config/siteConfig';
import PartnerListCard from './PartnerListCard';

const PartnersList = ({ partners }) => {
  const { t } = useTranslation();

  const { title, subtitle, emptyMessage, viewAllText, viewAllLink } = 
    siteConfig.partners.list;
  const translatedTitle = t("partners.listTitle", title);
  const translatedSubtitle = t("partners.listSubtitle", subtitle);
  const translatedEmpty = t("partners.listEmpty", emptyMessage);
  const translatedViewAll = t("partners.viewAll", viewAllText);

  if (!partners || partners.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">{translatedTitle}</h2>
        <p className="text-gray-500 mb-6">{translatedSubtitle}</p>
        <div className="text-center py-8">
          <Users className="mx-auto text-gray-300 mb-3" size={48} />
          <p className="text-gray-500">{translatedEmpty}</p>
        </div>
      </div>
    );
  }

  return ( 
     /* in Partner */
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">{translatedTitle}</h2>
          <p className="text-gray-500">{translatedSubtitle}</p>
        </div>
        <Link
          to={viewAllLink}
          className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          {translatedViewAll}

          <ArrowRight size={18} className="ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-5">
        {partners.slice(0, 3).map((partner, index) => (
          <PartnerListCard key={partner.id || `partner-${index}`} partner={partner} />
        ))}
      </div>
    </div>
  );
};

export default PartnersList;