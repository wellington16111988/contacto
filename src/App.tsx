import { useState } from 'react';
import { Monitor, Tablet, Smartphone, Download } from 'lucide-react';
import { ContactPagePreview, ViewportMode } from './components/ContactPagePreview';
import { ElementorGuideView } from './components/ElementorGuideView';
import { SeoAccessibilityView } from './components/SeoAccessibilityView';
import { downloadElementorZip } from './utils/elementorTemplateExport';

type ActiveSection = 'preview' | 'elementor' | 'seo';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('preview');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [footerEmail, setFooterEmail] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadZip = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await downloadElementorZip(footerEmail);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F4] text-[#2E2E2E]">
      {/* Barra superior limpa em 3 zonas */}
      <header className="bg-white border-b border-[#2E2E2E]/10 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zona 1: Título único da marca */}
          <button
            type="button"
            onClick={() => setActiveSection('preview')}
            className="text-[17px] sm:text-[18px] font-medium text-[#06685F] tracking-tight whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Cícera Alves da Silva
          </button>

          {/* Zona 2: Navegação concisa */}
          <nav aria-label="Seções do projeto" className="flex items-center gap-4 sm:gap-7 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveSection('preview')}
              className={`py-2 text-[14px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === 'preview'
                  ? 'border-[#06685F] text-[#06685F]'
                  : 'border-transparent text-[#2E2E2E]/75 hover:text-[#06685F]'
              }`}
            >
              Proposta Visual
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('elementor')}
              className={`py-2 text-[14px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === 'elementor'
                  ? 'border-[#06685F] text-[#06685F]'
                  : 'border-transparent text-[#2E2E2E]/75 hover:text-[#06685F]'
              }`}
            >
              Guia Elementor Free
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('seo')}
              className={`py-2 text-[14px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === 'seo'
                  ? 'border-[#06685F] text-[#06685F]'
                  : 'border-transparent text-[#2E2E2E]/75 hover:text-[#06685F]'
              }`}
            >
              SEO &amp; Acessibilidade
            </button>
          </nav>

          {/* Zona 3: 1 ação principal */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-[13px] font-medium text-white bg-[#06685F] hover:bg-[#05534C] disabled:opacity-70 rounded-[6px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isExporting ? 'Gerando .zip...' : 'Baixar Modelo (.zip)'}
              </span>
              <span className="sm:hidden">
                {isExporting ? '...' : '.ZIP'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Barra de controle do modo visual (fora do cabeçalho principal) */}
      {activeSection === 'preview' && (
        <div className="bg-[#EAEAEA]/70 border-b border-[#2E2E2E]/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
            {/* Seletor de dispositivo */}
            <div className="flex items-center gap-1 bg-white border border-[#2E2E2E]/10 p-1 rounded-[6px]">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap ${
                  viewport === 'desktop'
                    ? 'bg-[#06685F] text-white'
                    : 'text-[#2E2E2E]/75 hover:text-[#06685F]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap ${
                  viewport === 'tablet'
                    ? 'bg-[#06685F] text-white'
                    : 'text-[#2E2E2E]/75 hover:text-[#06685F]'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tablet</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium rounded-[4px] transition-colors whitespace-nowrap ${
                  viewport === 'mobile'
                    ? 'bg-[#06685F] text-white'
                    : 'text-[#2E2E2E]/75 hover:text-[#06685F]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Celular</span>
              </button>
            </div>

            {/* Simulador opcional para testar e incluir o e-mail do rodapé no .zip */}
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="simular-email-rodape"
                className="text-[12.5px] font-medium text-[#2E2E2E]/80 whitespace-nowrap"
              >
                E-mail do rodapé (opcional para o .zip):
              </label>
              <input
                id="simular-email-rodape"
                type="email"
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="copiar do rodapé do site..."
                className="w-56 sm:w-64 px-3 py-1.5 text-[13px] bg-white border border-[#2E2E2E]/15 rounded-[6px] text-[#2E2E2E] placeholder:text-[#2E2E2E]/45 focus:outline-none focus:border-[#06685F]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Área principal */}
      <div className="flex-1">
        {activeSection === 'preview' && (
          <ContactPagePreview viewport={viewport} footerEmail={footerEmail} />
        )}
        {activeSection === 'elementor' && (
          <ElementorGuideView footerEmail={footerEmail} />
        )}
        {activeSection === 'seo' && <SeoAccessibilityView />}
      </div>
    </div>
  );
}
