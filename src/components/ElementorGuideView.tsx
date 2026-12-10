import React, { useState } from 'react';
import {
  Check,
  Copy,
  Layers,
  Monitor,
  Tablet,
  Smartphone,
  Type,
  Palette,
  Ruler,
  FileArchive,
  FileCode2,
  FileText,
} from 'lucide-react';
import {
  COLOR_TOKENS,
  TYPOGRAPHY_SPECS,
  ELEMENTOR_STEPS,
  generateMarkdownExport,
} from '../data/contactSpecification';
import {
  downloadElementorZip,
  downloadElementorJson,
} from '../utils/elementorTemplateExport';

interface ElementorGuideViewProps {
  footerEmail: string;
}

export const ElementorGuideView: React.FC<ElementorGuideViewProps> = ({ footerEmail }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleDownloadZip = async () => {
    if (isZipping) return;
    setIsZipping(true);
    try {
      await downloadElementorZip(footerEmail);
    } finally {
      setIsZipping(false);
    }
  };

  const handleDownloadMarkdown = () => {
    const content = generateMarkdownExport();
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'guia-contato-elementor-free-cicera-alves.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1140px] mx-auto px-6 py-12 space-y-12 text-[#2E2E2E]">
      {/* Introdução técnica */}
      <section className="max-w-[780px]">
        <div className="w-11 h-[2px] bg-[#FF5500] mb-4" aria-hidden="true" />
        <p className="text-[14px] font-medium text-[#06685F] mb-2">
          Hello Elementor · Elementor Free (100% Nativo)
        </p>
        <h1
          className="text-[32px] md:text-[38px] leading-[1.22] font-medium text-[#06685F] mb-4"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Especificação Técnica e Guia de Montagem no Elementor Free
        </h1>
        <p className="text-[16px] leading-[1.65] text-[#2E2E2E]">
          Toda a estrutura abaixo utiliza exclusivamente recursos gratuitos e nativos do Elementor Free com Containers Flexbox ativados, sem dependência de Elementor Pro, plugins extras, PHP, JavaScript ou CSS personalizado.
        </p>
      </section>

      {/* Bloco 0 — Importação Direta no WordPress / Elementor Free */}
      <section
        aria-labelledby="importar-zip-titulo"
        className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6 md:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-[680px]">
            <h2
              id="importar-zip-titulo"
              className="text-[22px] font-medium text-[#06685F] mb-2"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Importar modelo pronto no WordPress (.zip / .json)
            </h2>
            <p className="text-[14.5px] leading-[1.6] text-[#2E2E2E]">
              O arquivo <span className="font-mono text-[13px]">modelo-contato-cicera-alves-elementor.zip</span> contém o modelo nativo em JSON com Containers Flexbox, pronto para importar no Elementor Free e editar visualmente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-white bg-[#06685F] hover:bg-[#05534C] disabled:opacity-70 rounded-[6px] transition-colors whitespace-nowrap"
            >
              <FileArchive className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isZipping ? 'Gerando .zip...' : 'Baixar Modelo (.zip)'}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadElementorJson(footerEmail)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#06685F] bg-[#F4F4F4] hover:bg-[#EAEAEA] border border-[#2E2E2E]/10 rounded-[6px] transition-colors whitespace-nowrap"
            >
              <FileCode2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Baixar .json direto</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-[#2E2E2E] bg-[#F4F4F4] hover:bg-[#EAEAEA] border border-[#2E2E2E]/10 rounded-[6px] transition-colors whitespace-nowrap"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Baixar Guia (.md)</span>
            </button>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-[13.5px] leading-[1.6] border-t border-[#2E2E2E]/10">
          <li className="pt-3">
            <strong className="text-[#06685F] block mb-1">1. Ative os Containers Flexbox</strong>
            No WordPress, confirme em <em>Elementor → Configurações → Recursos</em> que <strong>Container Flexbox</strong> está ativo.
          </li>
          <li className="pt-3">
            <strong className="text-[#06685F] block mb-1">2. Importe o arquivo .zip</strong>
            Acesse <em>Modelos → Modelos Salvos → Importar Modelos</em>, envie o arquivo <span className="font-mono text-[12px]">.zip</span> baixado e clique em <strong>Importar Agora</strong>.
          </li>
          <li className="pt-3">
            <strong className="text-[#06685F] block mb-1">3. Insira na página e ajuste o e-mail</strong>
            Abra sua página <strong>Contato</strong> com o Elementor, clique no ícone de pasta, insira o modelo salvo e preencha o e-mail do rodapé no Canal 1{footerEmail.trim() ? ` (já preenchido com ${footerEmail.trim()})` : ''}.
          </li>
        </ol>
      </section>

      {/* Bloco 1 — Sistema de Cores e Botões */}
      <section aria-labelledby="cores-titulo" className="space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <Palette className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="cores-titulo"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            01. Configurações de Cores, Contraste e Botões
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COLOR_TOKENS.map((token) => (
            <div
              key={token.hex}
              className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 flex items-start gap-4"
            >
              <div
                className="w-12 h-12 rounded-[6px] shrink-0 border border-[#2E2E2E]/15"
                style={{ backgroundColor: token.hex }}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-[16px] font-semibold text-[#06685F]">
                    {token.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleCopy(token.hex, token.hex)}
                    className="inline-flex items-center gap-1.5 font-mono text-[13px] px-2.5 py-1 rounded-[4px] bg-[#F4F4F4] hover:bg-[#EAEAEA] text-[#2E2E2E] transition-colors whitespace-nowrap"
                    aria-label={`Copiar código hexadecimal ${token.hex}`}
                  >
                    <span>{token.hex}</span>
                    {copiedKey === token.hex ? (
                      <Check className="w-3.5 h-3.5 text-[#06685F]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#2E2E2E]/60" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p className="text-[14px] leading-[1.55] text-[#2E2E2E] mb-1.5">
                  {token.role}
                </p>
                <p className="text-[12px] leading-[1.5] text-[#2E2E2E]/70">
                  {token.contrastNote}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6">
          <h3 className="text-[16px] font-semibold text-[#06685F] mb-3">
            Configuração padrão dos Botões (Widget Botão nativo)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[14px] leading-[1.6]">
            <div>
              <p className="font-semibold text-[#2E2E2E] mb-1">Estado Normal</p>
              <ul className="space-y-1 text-[#2E2E2E]/85">
                <li>Fundo: <span className="font-mono text-[13px]">#06685F</span></li>
                <li>Texto: <span className="font-mono text-[13px]">#FFFFFF</span></li>
                <li>Arredondamento: <span className="font-mono text-[13px]">6px</span></li>
                <li>Sombra: Nenhuma</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[#2E2E2E] mb-1">Estado Hover (Ao passar o mouse)</p>
              <ul className="space-y-1 text-[#2E2E2E]/85">
                <li>Fundo: <span className="font-mono text-[13px]">#05534C</span></li>
                <li>Texto: <span className="font-mono text-[13px]">#FFFFFF</span></li>
                <li>Duração da transição: <span className="font-mono text-[13px]">0.2s</span></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[#2E2E2E] mb-1">Dimensões e Toque (Acessibilidade)</p>
              <ul className="space-y-1 text-[#2E2E2E]/85">
                <li>Padding: <span className="font-mono text-[13px]">14px 22px</span></li>
                <li>Altura resultante: <span className="font-mono text-[13px]">≥ 46px</span></li>
                <li>Celular: Alinhamento Justificado (100%)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bloco 2 — Tipografia e Tamanhos Recomendados */}
      <section aria-labelledby="tipografia-titulo" className="space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <Type className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="tipografia-titulo"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            02. Tipografia e Tamanhos Recomendados
          </h2>
        </div>

        <p className="text-[15px] leading-[1.6] text-[#2E2E2E] max-w-[740px]">
          O par <strong>Lora</strong> (títulos serifados acolhedores) + <strong>DM Sans</strong> (leitura limpa e humana) está disponível nativamente na biblioteca de Google Fonts do Elementor Free. Configure como fontes globais em <em>Configurações do Site → Fontes Globais</em>.
        </p>

        <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] overflow-x-auto">
          <table className="w-full text-left border-collapse text-[14px]">
            <thead>
              <tr className="border-b border-[#2E2E2E]/10 bg-[#F4F4F4]/60 text-[#06685F]">
                <th className="py-3.5 px-4 font-semibold">Elemento</th>
                <th className="py-3.5 px-4 font-semibold">Tag</th>
                <th className="py-3.5 px-4 font-semibold">Família / Peso</th>
                <th className="py-3.5 px-4 font-semibold tabular-nums">Desktop</th>
                <th className="py-3.5 px-4 font-semibold tabular-nums">Tablet</th>
                <th className="py-3.5 px-4 font-semibold tabular-nums">Celular</th>
                <th className="py-3.5 px-4 font-semibold tabular-nums">Linha</th>
                <th className="py-3.5 px-4 font-semibold">Cor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E]/[0.07]">
              {TYPOGRAPHY_SPECS.map((row) => (
                <tr key={row.element} className="hover:bg-[#F4F4F4]/40">
                  <td className="py-3 px-4 font-medium text-[#2E2E2E]">{row.element}</td>
                  <td className="py-3 px-4 font-mono text-[12px] text-[#06685F]">{row.tag}</td>
                  <td className="py-3 px-4 text-[#2E2E2E]/85">
                    {row.fontFamily} · {row.weight}
                  </td>
                  <td className="py-3 px-4 font-mono text-[13px] tabular-nums">{row.desktopSize}</td>
                  <td className="py-3 px-4 font-mono text-[13px] tabular-nums">{row.tabletSize}</td>
                  <td className="py-3 px-4 font-mono text-[13px] tabular-nums">{row.mobileSize}</td>
                  <td className="py-3 px-4 font-mono text-[13px] tabular-nums">{row.lineHeight}</td>
                  <td className="py-3 px-4 font-mono text-[12px]">{row.color}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bloco 3 — Disposição Responsiva e Espaçamentos */}
      <section aria-labelledby="responsivo-titulo" className="space-y-5">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <Ruler className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="responsivo-titulo"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            03. Espaçamentos, Larguras e Disposição Responsiva
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#06685F]">
              <Monitor className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
              <h3 className="text-[17px] font-semibold">Desktop (≥ 1025px)</h3>
            </div>
            <ul className="text-[14px] leading-[1.6] space-y-2 text-[#2E2E2E]">
              <li><strong>Largura Boxed:</strong> <span className="font-mono text-[13px]">1140px</span></li>
              <li><strong>Seção 1:</strong> Bloco editorial alinhado à esquerda (máx. <span className="font-mono text-[13px]">700px</span>), padding <span className="font-mono text-[13px]">88px 24px 48px</span>.</li>
              <li><strong>Seção 2:</strong> Direção Linha, 3 colunas de <span className="font-mono text-[13px]">33.33%</span>, Gap <span className="font-mono text-[13px]">24px</span>, alinhamento Stretch.</li>
              <li><strong>Seção 3:</strong> Divisor 1px + encerramento discreto, padding inferior <span className="font-mono text-[13px]">80px</span>.</li>
            </ul>
          </div>

          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#06685F]">
              <Tablet className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
              <h3 className="text-[17px] font-semibold">Tablet (768px – 1024px)</h3>
            </div>
            <ul className="text-[14px] leading-[1.6] space-y-2 text-[#2E2E2E]">
              <li><strong>Seção 1:</strong> Padding reduzido para <span className="font-mono text-[13px]">64px 24px 40px</span>, H1 em <span className="font-mono text-[13px]">34px</span>.</li>
              <li><strong>Seção 2:</strong> Container Pai com <em>Envolver (Wrap)</em> ativo e Gap <span className="font-mono text-[13px]">20px</span>. Canais 1 e 2 com largura <span className="font-mono text-[13px]">48%</span>; Canal 3 com largura <span className="font-mono text-[13px]">100%</span> abaixo.</li>
              <li><strong>Resultado:</strong> Evita botões comprimidos em duas linhas.</li>
            </ul>
          </div>

          <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#06685F]">
              <Smartphone className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
              <h3 className="text-[17px] font-semibold">Celular (≤ 767px)</h3>
            </div>
            <ul className="text-[14px] leading-[1.6] space-y-2 text-[#2E2E2E]">
              <li><strong>Seção 1:</strong> Padding <span className="font-mono text-[13px]">48px 20px 32px</span>, H1 em <span className="font-mono text-[13px]">28px</span>.</li>
              <li><strong>Seção 2:</strong> Direção Coluna (empilhado), largura <span className="font-mono text-[13px]">100%</span>, Gap <span className="font-mono text-[13px]">16px</span>, padding interno <span className="font-mono text-[13px]">24px</span>.</li>
              <li><strong>Botões:</strong> Largura <span className="font-mono text-[13px]">100%</span> (Alinhamento Justificado) e altura ≥ <span className="font-mono text-[13px]">46px</span> para toque fácil.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bloco 4 — Guia Passo a Passo no Elementor Free */}
      <section aria-labelledby="elementor-passos-titulo" className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-[#2E2E2E]/10 pb-3">
          <Layers className="w-5 h-5 text-[#FF5500]" aria-hidden="true" />
          <h2
            id="elementor-passos-titulo"
            className="text-[24px] font-medium text-[#06685F]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            04. Guia Passo a Passo no Elementor Free (Containers e Widgets)
          </h2>
        </div>

        <div className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-5 text-[14px] leading-[1.6] text-[#2E2E2E]">
          <strong className="text-[#06685F]">Preparação no WordPress (antes de editar no Elementor):</strong>{' '}
          Crie a página chamada <strong>Contato</strong> (slug <span className="font-mono text-[13px]">/contato</span>), selecione o modelo de página padrão do tema <strong>Hello Elementor</strong> (mantendo cabeçalho e rodapé globais) e verifique em <em>Elementor → Configurações → Recursos</em> se <strong>Container Flexbox</strong> está ativo.
        </div>

        <div className="space-y-6">
          {ELEMENTOR_STEPS.map((step) => (
            <article
              key={step.id}
              className="bg-white border border-[#2E2E2E]/10 rounded-[8px] p-6 md:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#2E2E2E]/10 pb-4">
                <div>
                  <span className="text-[13px] font-medium text-[#FF5500] block mb-1">
                    Etapa {step.stepNumber}
                  </span>
                  <h3
                    className="text-[22px] font-medium text-[#06685F]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {step.title}
                  </h3>
                </div>
                <span className="font-mono text-[12px] text-[#2E2E2E]/75">
                  {step.structureType}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[14px] leading-[1.6]">
                <div>
                  <h4 className="font-semibold text-[#06685F] mb-2">Aba Layout (Container)</h4>
                  <ul className="space-y-1.5 text-[#2E2E2E] list-disc pl-4">
                    {step.layoutSettings.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#06685F] mb-2">Aba Estilo (Container)</h4>
                  <ul className="space-y-1.5 text-[#2E2E2E] list-disc pl-4">
                    {step.styleSettings.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#06685F] mb-2">Aba Avançado / Responsivo</h4>
                  <ul className="space-y-1.5 text-[#2E2E2E] list-disc pl-4">
                    {step.responsiveSettings.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-[15px] font-semibold text-[#06685F]">
                  Widgets nativos dentro deste Container:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {step.widgets.map((widget) => (
                    <div
                      key={widget.widgetName}
                      className="bg-[#F4F4F4]/65 border border-[#2E2E2E]/[0.08] rounded-[6px] p-4 space-y-2 text-[13.5px] leading-[1.55]"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <strong className="text-[#06685F]">{widget.widgetName}</strong>
                        <span className="font-mono text-[11.5px] text-[#2E2E2E]/70">
                          {widget.nativeType}
                        </span>
                      </div>

                      <div>
                        <span className="font-medium text-[#2E2E2E]">Conteúdo:</span>
                        <ul className="list-disc pl-4 text-[#2E2E2E]/85 mt-0.5 space-y-0.5">
                          {widget.contentSettings.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-medium text-[#2E2E2E]">Estilo:</span>
                        <ul className="list-disc pl-4 text-[#2E2E2E]/85 mt-0.5 space-y-0.5">
                          {widget.styleSettings.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>

                      {widget.advancedSettings && (
                        <div>
                          <span className="font-medium text-[#2E2E2E]">Avançado:</span>
                          <ul className="list-disc pl-4 text-[#2E2E2E]/85 mt-0.5 space-y-0.5">
                            {widget.advancedSettings.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
