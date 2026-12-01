import React from 'react';
import PageHeader from '../../components/common/PageHeader';
import SEO from '../../components/common/SEO';
import { PUBLIC_ROUTE_SEO } from '../../utils/seoRoutesConfig';
import { FiBookOpen, FiClock, FiEye, FiDownload } from 'react-icons/fi';
import { ACADEMIC_PUBLICATIONS } from '../../config/academicDocuments';

const Downloads = () => {
  const availablePublications = ACADEMIC_PUBLICATIONS.filter((item) => item.isAvailable);

  const downloadsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ssglobalpublicschool.com/' },
      { '@type': 'ListItem', position: 2, name: 'Academic Resources', item: 'https://www.ssglobalpublicschool.com/downloads' },
    ],
  };

  return (
    <main className="bg-[#F4EFE3] text-[#252821]">
      <SEO
        title={PUBLIC_ROUTE_SEO['/downloads'].title}
        description={PUBLIC_ROUTE_SEO['/downloads'].description}
        canonicalUrl={PUBLIC_ROUTE_SEO['/downloads'].canonicalUrl}
        jsonLd={downloadsSchema}
      />
      <PageHeader
        title="Academic Resources"
        subtitle="Access official academic documents including the Academic Calendar, syllabus, book lists, and examination schedules."
        breadcrumb={[{ label: 'Academic Resources' }]}
      />

      <section className="py-14 bg-[#F4EFE3] min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Information Notice Banner */}
          <div className="bg-[#34483B] text-[#F4EFE3] p-7 sm:p-8 rounded-sm border border-[#27372D] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD8746] inline-flex items-center gap-1.5">
                <FiClock /> Official Academic Portal
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight text-[#F4EFE3]">
                Official School Academic Resources
              </h2>
              <p className="text-[#EBE2CC]/85 text-sm max-w-2xl leading-relaxed">
                Access official academic documents including the Academic Calendar, book lists, examination routines, and syllabus guidelines.
              </p>
            </div>

            <div className="px-4 py-2.5 rounded-sm bg-[#27372D] border border-[#4B6353] text-xs font-semibold text-[#EBE2CC] shrink-0 flex items-center gap-2">
              <FiBookOpen className="text-[#AD8746] text-base" /> S.S. Global Academic Portal
            </div>
          </div>

          <div className="space-y-5">
            <h3 className="text-xl font-bold font-serif text-[#34483B] border-l-2 border-[#AD8746] pl-3">
              Official Academic Publications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availablePublications.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="bg-[#EBE2CC]/75 rounded-sm p-6 border-2 border-[#AD8746] flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-sm text-[10px] font-semibold uppercase tracking-wider bg-[#F4EFE3] text-[#34483B] border border-[#CFC5B1] flex items-center gap-1.5">
                          <Icon className="text-[#AD8746]" /> {item.category}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F4EFE3] bg-[#34483B] px-2.5 py-0.5 rounded-sm">
                          Available
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-bold font-serif text-[#34483B] text-xl leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[#55594E] text-xs leading-relaxed bg-[#F4EFE3] p-3.5 rounded-sm border border-[#CFC5B1]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#CFC5B1] flex items-center gap-3">
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-3 bg-[#F4EFE3] hover:bg-[#DED5C1] text-[#34483B] font-semibold text-xs rounded-sm transition-colors flex items-center justify-center gap-1.5 border border-[#CFC5B1]"
                      >
                        <FiEye className="text-sm" /> View PDF
                      </a>
                      <a
                        href={item.pdfUrl}
                        download={item.downloadFilename}
                        className="flex-1 py-2.5 px-3 bg-[#34483B] hover:bg-[#27372D] text-[#F4EFE3] font-semibold text-xs rounded-sm transition-colors flex items-center justify-center gap-1.5"
                      >
                        <FiDownload className="text-sm text-[#AD8746]" /> Download PDF
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Downloads;
