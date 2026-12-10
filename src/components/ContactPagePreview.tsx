import React, { useState } from 'react';
import { Mail, MessageCircle, Instagram, ArrowUpRight, Info } from 'lucide-react';
import { PAGE_COPY } from '../data/contactSpecification';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface ContactPagePreviewProps {
  viewport: ViewportMode;
  footerEmail: string;
}

export const ContactPagePreview: React.FC<ContactPagePreviewProps> = ({
  viewport,
  footerEmail,
}) => {
  const [emailNoticeOpen, setEmailNoticeOpen] = useState(false);

  const hasCustomEmail = footerEmail.trim().length > 0;
  const resolvedEmail = hasCustomEmail ? footerEmail.trim() : null;

  const isDesktop = viewport === 'desktop';
  const isTablet = viewport === 'tablet';
  const isMobile = viewport === 'mobile';

  const frameWidthClass = isDesktop
    ? 'w-full'
    : isTablet
      ? 'w-full max-w-[768px] mx-auto border-x border-[#2E2E2E]/10 shadow-sm'
      : 'w-full max-w-[390px] mx-auto border-x border-[#2E2E2E]/10 shadow-sm';

  const section1Padding = isDesktop
    ? 'pt-20 pb-12 px-6'
    : isTablet
      ? 'pt-14 pb-10 px-6'
      : 'pt-10 pb-8 px-5';

  const section2Padding = isDesktop
    ? 'pt-2 pb-16 px-6'
    : isTablet
      ? 'pt-2 pb-12 px-6'
      : 'pt-2 pb-10 px-5';

  const section3Padding = isDesktop
    ? 'pt-0 pb-20 px-6'
    : isTablet
      ? 'pt-0 pb-14 px-6'
      : 'pt-2 pb-12 px-5';

  const h1Size = isDesktop
    ? 'text-[42px]'
    : isTablet
      ? 'text-[34px]'
      : 'text-[28px]';

  const gridClass = isDesktop
    ? 'grid grid-cols-3 gap-6'
    : isTablet
      ? 'grid grid-cols-2 gap-5'
      : 'grid grid-cols-1 gap-4';

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!resolvedEmail) {
      e.preventDefault();
      setEmailNoticeOpen((prev) => !prev);
    }
  };

  return (
    <div className={`bg-[#F4F4F4] text-[#2E2E2E] transition-all duration-200 ${frameWidthClass}`}>
      {/* Contexto discreto do tema Hello Elementor (Cabeçalho global do site) */}
      <div className="border-b border-[#2E2E2E]/[0.07] bg-[#F4F4F4]">
        <div className="max-w-[1140px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <span
            className="font-serif text-[16px] font-medium text-[#06685F] whitespace-nowrap"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Cícera Alves da Silva
          </span>
          <span className="text-[12px] text-[#2E2E2E]/60 whitespace-nowrap">
            Cabeçalho global do tema (Hello Elementor)
          </span>
        </div>
      </div>

      {/* Conteúdo principal da página /contato */}
      <main aria-label="Conteúdo da página de contato">
        {/* Seção 1 — Apresentação */}
        <section aria-labelledby="contato-heading" className="bg-[#F4F4F4]">
          <div className={`max-w-[1140px] mx-auto ${section1Padding}`}>
            <div className="max-w-[700px]">
              {/* Widget Divisor nativo (44px x 2px em #FF5500) */}
              <div
                className="w-11 h-[2px] bg-[#FF5500] mb-5"
                aria-hidden="true"
              />

              {/* Identificação profissional (sem pílula, texto limpo) */}
              <p className="text-[14px] font-medium tracking-[0.02em] text-[#06685F] mb-3">
                {PAGE_COPY.section1.identification}
              </p>

              {/* Título principal único H1 */}
              <h1
                id="contato-heading"
                className={`${h1Size} leading-[1.22] font-medium text-[#06685F] mb-6`}
                style={{ fontFamily: 'var(--font-serif)', textWrap: 'balance' }}
              >
                {PAGE_COPY.section1.h1}
              </h1>

              {/* Texto de acolhimento */}
              <div
                className={`space-y-4 max-w-[640px] text-[#2E2E2E] leading-[1.65] ${
                  isDesktop ? 'text-[17px]' : 'text-[16px]'
                }`}
              >
                {PAGE_COPY.section1.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Seção 2 — Canais de contato */}
        <section aria-label="Canais de contato" className="bg-[#F4F4F4]">
          <div className={`max-w-[1140px] mx-auto ${section2Padding}`}>
            <div className={gridClass}>
              {/* Canal 1 — E-mail */}
              <article
                className={`bg-white border border-[#2E2E2E]/10 rounded-[8px] flex flex-col justify-between ${
                  isMobile ? 'p-6' : 'p-8'
                }`}
              >
                <div>
                  <div className="mb-5 text-[#FF5500]" aria-hidden="true">
                    <Mail className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h2
                    className="text-[22px] md:text-[24px] leading-[1.3] font-medium text-[#06685F] mb-3"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {PAGE_COPY.section2.channels[0].title}
                  </h2>

                  <p className="text-[15px] leading-[1.6] text-[#2E2E2E] mb-4">
                    {PAGE_COPY.section2.channels[0].description}
                  </p>

                  <h3 className="text-[15px] font-semibold text-[#06685F] mb-6 break-all">
                    {resolvedEmail ? (
                      resolvedEmail
                    ) : (
                      <span className="text-[#2E2E2E]/75 font-medium">
                        [Reutilizar e-mail do rodapé do site]
                      </span>
                    )}
                  </h3>
                </div>

                <div>
                  <a
                    href={resolvedEmail ? `mailto:${resolvedEmail}` : '#email-rodape'}
                    onClick={handleEmailClick}
                    aria-label={PAGE_COPY.section2.channels[0].ariaLabel}
                    className={`inline-flex items-center justify-center gap-2 bg-[#06685F] hover:bg-[#05534C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] text-white text-[15px] font-medium rounded-[6px] px-[22px] py-[13px] min-h-[46px] transition-colors duration-150 whitespace-nowrap ${
                      isMobile ? 'w-full' : 'w-full sm:w-auto'
                    }`}
                  >
                    <span>{PAGE_COPY.section2.channels[0].buttonLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  {emailNoticeOpen && !resolvedEmail && (
                    <div
                      role="status"
                      className="mt-3 p-3 rounded-[6px] bg-[#F4F4F4] border border-[#2E2E2E]/10 text-[13px] leading-[1.5] text-[#2E2E2E] flex items-start gap-2"
                    >
                      <Info className="w-4 h-4 text-[#FF5500] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        No Elementor Free, copie exatamente o endereço e o link{' '}
                        <code className="font-mono text-[12px]">mailto:</code> do rodapé de{' '}
                        <strong>ciceraalvespsicologa.com</strong>. Nenhum endereço foi inventado.
                      </span>
                    </div>
                  )}
                </div>
              </article>

              {/* Canal 2 — WhatsApp */}
              <article
                className={`bg-white border border-[#2E2E2E]/10 rounded-[8px] flex flex-col justify-between ${
                  isMobile ? 'p-6' : 'p-8'
                }`}
              >
                <div>
                  <div className="mb-5 text-[#FF5500]" aria-hidden="true">
                    <MessageCircle className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h2
                    className="text-[22px] md:text-[24px] leading-[1.3] font-medium text-[#06685F] mb-3"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {PAGE_COPY.section2.channels[1].title}
                  </h2>

                  <p className="text-[15px] leading-[1.6] text-[#2E2E2E] mb-4">
                    {PAGE_COPY.section2.channels[1].description}
                  </p>

                  <h3 className="text-[16px] font-semibold text-[#06685F] mb-6 tabular-nums">
                    {PAGE_COPY.section2.channels[1].detail}
                  </h3>
                </div>

                <div>
                  <a
                    href={PAGE_COPY.section2.channels[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={PAGE_COPY.section2.channels[1].ariaLabel}
                    className={`inline-flex items-center justify-center gap-2 bg-[#06685F] hover:bg-[#05534C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] text-white text-[15px] font-medium rounded-[6px] px-[22px] py-[13px] min-h-[46px] transition-colors duration-150 whitespace-nowrap ${
                      isMobile ? 'w-full' : 'w-full sm:w-auto'
                    }`}
                  >
                    <span>{PAGE_COPY.section2.channels[1].buttonLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {/* Canal 3 — Instagram */}
              <article
                className={`bg-white border border-[#2E2E2E]/10 rounded-[8px] flex flex-col justify-between ${
                  isMobile ? 'p-6' : 'p-8'
                } ${isTablet ? 'col-span-2' : ''}`}
              >
                <div>
                  <div className="mb-5 text-[#FF5500]" aria-hidden="true">
                    <Instagram className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h2
                    className="text-[22px] md:text-[24px] leading-[1.3] font-medium text-[#06685F] mb-3"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {PAGE_COPY.section2.channels[2].title}
                  </h2>

                  <p className="text-[15px] leading-[1.6] text-[#2E2E2E] mb-4">
                    {PAGE_COPY.section2.channels[2].description}
                  </p>

                  <h3 className="text-[16px] font-semibold text-[#06685F] mb-6">
                    {PAGE_COPY.section2.channels[2].detail}
                  </h3>
                </div>

                <div>
                  <a
                    href={PAGE_COPY.section2.channels[2].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={PAGE_COPY.section2.channels[2].ariaLabel}
                    className={`inline-flex items-center justify-center gap-2 bg-[#06685F] hover:bg-[#05534C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500] text-white text-[15px] font-medium rounded-[6px] px-[22px] py-[13px] min-h-[46px] transition-colors duration-150 whitespace-nowrap ${
                      isMobile ? 'w-full' : 'w-full sm:w-auto'
                    }`}
                  >
                    <span>{PAGE_COPY.section2.channels[2].buttonLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Seção 3 — Encerramento institucional */}
        <section aria-label="Encerramento institucional" className="bg-[#F4F4F4]">
          <div className={`max-w-[1140px] mx-auto ${section3Padding}`}>
            <div className="border-t border-[#2E2E2E]/12 pt-8">
              <p className="text-[15px] leading-[1.6] text-[#2E2E2E]">
                {PAGE_COPY.section3.text}
              </p>
              <p
                className="text-[15px] leading-[1.6] font-medium text-[#06685F] mt-1.5"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {PAGE_COPY.section3.signature}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Contexto discreto do tema Hello Elementor (Rodapé global do site) */}
      <div className="border-t border-[#2E2E2E]/[0.07] bg-[#EAEAEA]/60">
        <div className="max-w-[1140px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#2E2E2E]/65">
          <span>Rodapé global do site · ciceraalvespsicologa.com</span>
          <span>
            E-mail oficial do rodapé:{' '}
            <strong className="font-medium text-[#06685F]">
              {resolvedEmail || '[Reutilizar o e-mail já configurado no rodapé]'}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
};
