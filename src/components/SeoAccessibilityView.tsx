import React, { useState } from 'react';
import { Check, Copy, Search, ShieldCheck, Link as LinkIcon } from 'lucide-react';
import { PAGE_COPY } from '../data/contactSpecification';

export const SeoAccessibilityView: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <div className="max-w-[1140px] mx-auto px-6 py-12 space-y-10 text-[#2E2E2E]">
      <section className="max-w-[760px]">
        <div className="w-11 h-[2px] bg-[#FF5500] mb-4" aria-hidden="true" />
        <p className="text-[14px] font-medium text-[#06685F] mb-2">
          Padrões Web · Acessibilidade e Indexação
        </p>
        <h1
          className="text-[32px] md:text-[38px] leading-[1.22] font-medium text-[#06685F] mb-4"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          SEO, Links Oficiais e Acessibilidade (WCAG AA)
        </h1>
        <p className="text-[16px] leading-[1.65] text-[#2E2E2E]">
          Configurações exatas para preencher no plugin de SEO do WordPress (Yoast SEO ou Rank Math) e boas práticas de acessibilidade aplicadas diretamente nos widgets nativos do Elementor Free.
        </p>
      </section>

      {/* SEO Fields */}
      <section aria-labelledby="seo-config" className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <Search className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="seo-config"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Metadados SEO da Página
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            { id: 'seo-title', label: 'Título SEO', value: PAGE_COPY.seo.title },
            { id: 'seo-desc', label: 'Meta descrição', value: PAGE_COPY.seo.description },
            { id: 'seo-kw', label: 'Palavra-chave principal', value: PAGE_COPY.seo.keyword },
          ].map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[13px] font-medium text-[#06685F] block mb-1">
                  {item.label}
                </span>
                <p className="text-[15px] text-[#2E2E2E] font-medium">{item.value}</p>
              </div>
              <button
                type="button"
                onClick={() => copyText(item.value, item.id)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#F4F4F4] hover:bg-[#EAEAEA] text-[13px] font-medium text-[#2E2E2E] transition-colors shrink-0 whitespace-nowrap"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#06685F]" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#2E2E2E]/70" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Links Oficiais */}
      <section aria-labelledby="links-oficiais" className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <LinkIcon className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="links-oficiais"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Links e Atributos dos Botões
          </h2>
        </div>

        <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-[#2E2E2E]/10 bg-[#F4F4F4]/60 text-[#06685F]">
                <th className="py-3.5 px-4 font-semibold">Canal</th>
                <th className="py-3.5 px-4 font-semibold">Texto do Botão</th>
                <th className="py-3.5 px-4 font-semibold">URL / Destino</th>
                <th className="py-3.5 px-4 font-semibold">Abertura</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E]/[0.07]">
              <tr>
                <td className="py-3.5 px-4 font-medium">E-mail</td>
                <td className="py-3.5 px-4">Enviar e-mail</td>
                <td className="py-3.5 px-4 font-mono text-[13px] text-[#06685F]">
                  mailto:[copiar_email_do_rodape]
                </td>
                <td className="py-3.5 px-4 text-[#2E2E2E]/80">Mesma aba (padrão mailto)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium">WhatsApp</td>
                <td className="py-3.5 px-4">Conversar pelo WhatsApp</td>
                <td className="py-3.5 px-4 font-mono text-[13px] text-[#06685F]">
                  https://wa.me/5574981542389
                </td>
                <td className="py-3.5 px-4 text-[#2E2E2E]/80">Nova aba (rel=&quot;noopener&quot;)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium">Instagram</td>
                <td className="py-3.5 px-4">Visitar Instagram</td>
                <td className="py-3.5 px-4 font-mono text-[13px] text-[#06685F]">
                  https://www.instagram.com/ciceraalves.psi/
                </td>
                <td className="py-3.5 px-4 text-[#2E2E2E]/80">Nova aba (rel=&quot;noopener&quot;)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Checklist de Acessibilidade e Desempenho */}
      <section aria-labelledby="acessibilidade-checklist" className="space-y-4">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <ShieldCheck className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="acessibilidade-checklist"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Checklist de Acessibilidade, Hierarquia e Desempenho
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] leading-[1.6]">
          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 space-y-2">
            <h3 className="font-semibold text-[#06685F]">Hierarquia Semântica Única</h3>
            <p>
              Apenas um <strong>H1</strong> (&ldquo;Entre em contato com Cícera Alves da Silva&rdquo;). Os três canais usam <strong>H2</strong> (&ldquo;E-mail&rdquo;, &ldquo;WhatsApp&rdquo;, &ldquo;Instagram&rdquo;) e os dados de contato diretos usam <strong>H3</strong>. A identificação acima do título principal usa tag <strong>&lt;p&gt;</strong>.
            </p>
          </div>

          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 space-y-2">
            <h3 className="font-semibold text-[#06685F]">Contraste e Leitura Confortável</h3>
            <p>
              Texto principal em <strong>#2E2E2E</strong> sobre <strong>#F4F4F4</strong> e <strong>#FFFFFF</strong> supera 12:1 (nível AAA). Títulos e botões em <strong>#06685F</strong> superam 5,8:1 (nível AA). O laranja <strong>#FF5500</strong> é restrito a ícones e divisor decorativo.
            </p>
          </div>

          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 space-y-2">
            <h3 className="font-semibold text-[#06685F]">Links Claros e Área de Toque</h3>
            <p>
              Os botões utilizam rótulos descritivos claros (&ldquo;Enviar e-mail&rdquo;, &ldquo;Conversar pelo WhatsApp&rdquo;, &ldquo;Visitar Instagram&rdquo;) em vez de termos vagos como &ldquo;Clique aqui&rdquo;, com altura mínima de 46px para conforto motor e em telas sensíveis ao toque.
            </p>
          </div>

          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 space-y-2">
            <h3 className="font-semibold text-[#06685F]">Velocidade de Carregamento</h3>
            <p>
              Ao dispensar imagens pesadas, sliders e plugins extras de formulário, a página tem peso mínimo de DOM e recursos, carregando rapidamente mesmo em conexões móveis 3G/4G.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
