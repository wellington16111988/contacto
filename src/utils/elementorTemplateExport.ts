import JSZip from 'jszip';
import { PAGE_COPY } from '../data/contactSpecification';

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildElementorFreeTemplateJson(footerEmail?: string) {
  const cleanEmail = footerEmail?.trim() || '';
  const emailDisplay = cleanEmail || '[Inserir o mesmo e-mail do rodapé do site]';
  const emailHref = cleanEmail ? `mailto:${cleanEmail}` : 'mailto:SEU-EMAIL-DO-RODAPE';

  return {
    content: [
      // SEÇÃO 1 — Apresentação
      {
        id: 'sec1001a',
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1140, sizes: [] },
          flex_direction: 'column',
          flex_align_items: 'flex-start',
          flex_gap: { column: '16', row: '16', isLinked: true, unit: 'px' },
          background_background: 'classic',
          background_color: '#F4F4F4',
          padding: { unit: 'px', top: '88', right: '24', bottom: '48', left: '24', isLinked: false },
          padding_tablet: { unit: 'px', top: '64', right: '24', bottom: '40', left: '24', isLinked: false },
          padding_mobile: { unit: 'px', top: '48', right: '20', bottom: '32', left: '20', isLinked: false },
        },
        elements: [
          {
            id: 'w101diva',
            elType: 'widget',
            widgetType: 'divider',
            settings: {
              style: 'solid',
              width: { unit: 'px', size: 44, sizes: [] },
              align: 'left',
              color: '#FF5500',
              weight: { unit: 'px', size: 2, sizes: [] },
              gap: { unit: 'px', size: 0, sizes: [] },
            },
            elements: [],
          },
          {
            id: 'w102idpa',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: PAGE_COPY.section1.identification,
              header_size: 'p',
              title_color: '#06685F',
              typography_typography: 'custom',
              typography_font_family: 'DM Sans',
              typography_font_size: { unit: 'px', size: 14 },
              typography_font_size_mobile: { unit: 'px', size: 13 },
              typography_font_weight: '500',
              typography_line_height: { unit: 'em', size: 1.4 },
            },
            elements: [],
          },
          {
            id: 'w103h1aa',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: PAGE_COPY.section1.h1,
              header_size: 'h1',
              title_color: '#06685F',
              typography_typography: 'custom',
              typography_font_family: 'Lora',
              typography_font_size: { unit: 'px', size: 42 },
              typography_font_size_tablet: { unit: 'px', size: 34 },
              typography_font_size_mobile: { unit: 'px', size: 28 },
              typography_font_weight: '500',
              typography_line_height: { unit: 'em', size: 1.22 },
              _element_width: 'initial',
              _element_custom_width: { unit: 'px', size: 700 },
            },
            elements: [],
          },
          {
            id: 'w104txta',
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor: PAGE_COPY.section1.paragraphs.map((p) => `<p>${p}</p>`).join(''),
              text_color: '#2E2E2E',
              typography_typography: 'custom',
              typography_font_family: 'DM Sans',
              typography_font_size: { unit: 'px', size: 17 },
              typography_font_size_tablet: { unit: 'px', size: 16 },
              typography_font_size_mobile: { unit: 'px', size: 16 },
              typography_font_weight: '400',
              typography_line_height: { unit: 'em', size: 1.65 },
              _element_width: 'initial',
              _element_custom_width: { unit: 'px', size: 640 },
            },
            elements: [],
          },
        ],
      },

      // SEÇÃO 2 — Canais de contato (3 colunas)
      {
        id: 'sec2001b',
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1140, sizes: [] },
          flex_direction: 'row',
          flex_direction_mobile: 'column',
          flex_wrap_tablet: 'wrap',
          flex_align_items: 'stretch',
          flex_gap: { column: '24', row: '24', isLinked: true, unit: 'px' },
          flex_gap_tablet: { column: '20', row: '20', isLinked: true, unit: 'px' },
          flex_gap_mobile: { column: '16', row: '16', isLinked: true, unit: 'px' },
          background_background: 'classic',
          background_color: '#F4F4F4',
          padding: { unit: 'px', top: '8', right: '24', bottom: '64', left: '24', isLinked: false },
          padding_tablet: { unit: 'px', top: '8', right: '24', bottom: '48', left: '24', isLinked: false },
          padding_mobile: { unit: 'px', top: '8', right: '20', bottom: '40', left: '20', isLinked: false },
        },
        elements: [
          // Canal 1 — E-mail
          {
            id: 'col201em',
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              width: { unit: '%', size: 33.33 },
              width_tablet: { unit: '%', size: 48 },
              width_mobile: { unit: '%', size: 100 },
              flex_direction: 'column',
              flex_justify_content: 'space-between',
              flex_gap: { column: '20', row: '20', isLinked: true, unit: 'px' },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_border: 'solid',
              border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
              border_color: 'rgba(46, 46, 46, 0.1)',
              border_radius: { unit: 'px', top: '8', right: '8', bottom: '8', left: '8', isLinked: true },
              padding: { unit: 'px', top: '32', right: '32', bottom: '32', left: '32', isLinked: true },
              padding_mobile: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true },
            },
            elements: [
              {
                id: 'top201em',
                elType: 'container',
                isInner: true,
                settings: {
                  content_width: 'full',
                  flex_direction: 'column',
                  flex_gap: { column: '12', row: '12', isLinked: true, unit: 'px' },
                  padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
                },
                elements: [
                  {
                    id: 'ico201em',
                    elType: 'widget',
                    widgetType: 'icon',
                    settings: {
                      selected_icon: { value: 'far fa-envelope', library: 'fa-regular' },
                      view: 'default',
                      align: 'left',
                      primary_color: '#FF5500',
                      size: { unit: 'px', size: 24 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h2_201em',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: 'E-mail',
                      header_size: 'h2',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'Lora',
                      typography_font_size: { unit: 'px', size: 24 },
                      typography_font_size_mobile: { unit: 'px', size: 22 },
                      typography_font_weight: '500',
                      typography_line_height: { unit: 'em', size: 1.3 },
                    },
                    elements: [],
                  },
                  {
                    id: 'txt201em',
                    elType: 'widget',
                    widgetType: 'text-editor',
                    settings: {
                      editor: `<p>${PAGE_COPY.section2.channels[0].description}</p>`,
                      text_color: '#2E2E2E',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 15 },
                      typography_font_weight: '400',
                      typography_line_height: { unit: 'em', size: 1.6 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h3_201em',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: emailDisplay,
                      header_size: 'h3',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 15 },
                      typography_font_weight: '600',
                      typography_line_height: { unit: 'em', size: 1.4 },
                    },
                    elements: [],
                  },
                ],
              },
              {
                id: 'btn201em',
                elType: 'widget',
                widgetType: 'button',
                settings: {
                  text: 'Enviar e-mail',
                  link: { url: emailHref, is_external: false, nofollow: false, custom_attributes: '' },
                  align: 'left',
                  align_mobile: 'justify',
                  typography_typography: 'custom',
                  typography_font_family: 'DM Sans',
                  typography_font_size: { unit: 'px', size: 15 },
                  typography_font_weight: '500',
                  button_text_color: '#FFFFFF',
                  background_color: '#06685F',
                  button_background_hover_color: '#05534C',
                  hover_color: '#FFFFFF',
                  border_radius: { unit: 'px', top: '6', right: '6', bottom: '6', left: '6', isLinked: true },
                  text_padding: { unit: 'px', top: '14', right: '22', bottom: '14', left: '22', isLinked: false },
                },
                elements: [],
              },
            ],
          },

          // Canal 2 — WhatsApp
          {
            id: 'col202wa',
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              width: { unit: '%', size: 33.33 },
              width_tablet: { unit: '%', size: 48 },
              width_mobile: { unit: '%', size: 100 },
              flex_direction: 'column',
              flex_justify_content: 'space-between',
              flex_gap: { column: '20', row: '20', isLinked: true, unit: 'px' },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_border: 'solid',
              border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
              border_color: 'rgba(46, 46, 46, 0.1)',
              border_radius: { unit: 'px', top: '8', right: '8', bottom: '8', left: '8', isLinked: true },
              padding: { unit: 'px', top: '32', right: '32', bottom: '32', left: '32', isLinked: true },
              padding_mobile: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true },
            },
            elements: [
              {
                id: 'top202wa',
                elType: 'container',
                isInner: true,
                settings: {
                  content_width: 'full',
                  flex_direction: 'column',
                  flex_gap: { column: '12', row: '12', isLinked: true, unit: 'px' },
                  padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
                },
                elements: [
                  {
                    id: 'ico202wa',
                    elType: 'widget',
                    widgetType: 'icon',
                    settings: {
                      selected_icon: { value: 'fab fa-whatsapp', library: 'fa-brands' },
                      view: 'default',
                      align: 'left',
                      primary_color: '#FF5500',
                      size: { unit: 'px', size: 24 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h2_202wa',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: 'WhatsApp',
                      header_size: 'h2',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'Lora',
                      typography_font_size: { unit: 'px', size: 24 },
                      typography_font_size_mobile: { unit: 'px', size: 22 },
                      typography_font_weight: '500',
                      typography_line_height: { unit: 'em', size: 1.3 },
                    },
                    elements: [],
                  },
                  {
                    id: 'txt202wa',
                    elType: 'widget',
                    widgetType: 'text-editor',
                    settings: {
                      editor: `<p>${PAGE_COPY.section2.channels[1].description}</p>`,
                      text_color: '#2E2E2E',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 15 },
                      typography_font_weight: '400',
                      typography_line_height: { unit: 'em', size: 1.6 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h3_202wa',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: '(74) 98154-2389',
                      header_size: 'h3',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 16 },
                      typography_font_weight: '600',
                      typography_line_height: { unit: 'em', size: 1.4 },
                    },
                    elements: [],
                  },
                ],
              },
              {
                id: 'btn202wa',
                elType: 'widget',
                widgetType: 'button',
                settings: {
                  text: 'Conversar pelo WhatsApp',
                  link: {
                    url: 'https://wa.me/5574981542389',
                    is_external: true,
                    nofollow: false,
                    custom_attributes: 'rel|noopener noreferrer',
                  },
                  align: 'left',
                  align_mobile: 'justify',
                  typography_typography: 'custom',
                  typography_font_family: 'DM Sans',
                  typography_font_size: { unit: 'px', size: 15 },
                  typography_font_weight: '500',
                  button_text_color: '#FFFFFF',
                  background_color: '#06685F',
                  button_background_hover_color: '#05534C',
                  hover_color: '#FFFFFF',
                  border_radius: { unit: 'px', top: '6', right: '6', bottom: '6', left: '6', isLinked: true },
                  text_padding: { unit: 'px', top: '14', right: '22', bottom: '14', left: '22', isLinked: false },
                },
                elements: [],
              },
            ],
          },

          // Canal 3 — Instagram
          {
            id: 'col203ig',
            elType: 'container',
            isInner: true,
            settings: {
              content_width: 'full',
              width: { unit: '%', size: 33.33 },
              width_tablet: { unit: '%', size: 100 },
              width_mobile: { unit: '%', size: 100 },
              flex_direction: 'column',
              flex_justify_content: 'space-between',
              flex_gap: { column: '20', row: '20', isLinked: true, unit: 'px' },
              background_background: 'classic',
              background_color: '#FFFFFF',
              border_border: 'solid',
              border_width: { unit: 'px', top: '1', right: '1', bottom: '1', left: '1', isLinked: true },
              border_color: 'rgba(46, 46, 46, 0.1)',
              border_radius: { unit: 'px', top: '8', right: '8', bottom: '8', left: '8', isLinked: true },
              padding: { unit: 'px', top: '32', right: '32', bottom: '32', left: '32', isLinked: true },
              padding_mobile: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true },
            },
            elements: [
              {
                id: 'top203ig',
                elType: 'container',
                isInner: true,
                settings: {
                  content_width: 'full',
                  flex_direction: 'column',
                  flex_gap: { column: '12', row: '12', isLinked: true, unit: 'px' },
                  padding: { unit: 'px', top: '0', right: '0', bottom: '0', left: '0', isLinked: true },
                },
                elements: [
                  {
                    id: 'ico203ig',
                    elType: 'widget',
                    widgetType: 'icon',
                    settings: {
                      selected_icon: { value: 'fab fa-instagram', library: 'fa-brands' },
                      view: 'default',
                      align: 'left',
                      primary_color: '#FF5500',
                      size: { unit: 'px', size: 24 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h2_203ig',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: 'Instagram',
                      header_size: 'h2',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'Lora',
                      typography_font_size: { unit: 'px', size: 24 },
                      typography_font_size_mobile: { unit: 'px', size: 22 },
                      typography_font_weight: '500',
                      typography_line_height: { unit: 'em', size: 1.3 },
                    },
                    elements: [],
                  },
                  {
                    id: 'txt203ig',
                    elType: 'widget',
                    widgetType: 'text-editor',
                    settings: {
                      editor: `<p>${PAGE_COPY.section2.channels[2].description}</p>`,
                      text_color: '#2E2E2E',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 15 },
                      typography_font_weight: '400',
                      typography_line_height: { unit: 'em', size: 1.6 },
                    },
                    elements: [],
                  },
                  {
                    id: 'h3_203ig',
                    elType: 'widget',
                    widgetType: 'heading',
                    settings: {
                      title: '@ciceraalves.psi',
                      header_size: 'h3',
                      title_color: '#06685F',
                      typography_typography: 'custom',
                      typography_font_family: 'DM Sans',
                      typography_font_size: { unit: 'px', size: 16 },
                      typography_font_weight: '600',
                      typography_line_height: { unit: 'em', size: 1.4 },
                    },
                    elements: [],
                  },
                ],
              },
              {
                id: 'btn203ig',
                elType: 'widget',
                widgetType: 'button',
                settings: {
                  text: 'Visitar Instagram',
                  link: {
                    url: 'https://www.instagram.com/ciceraalves.psi/',
                    is_external: true,
                    nofollow: false,
                    custom_attributes: 'rel|noopener noreferrer',
                  },
                  align: 'left',
                  align_mobile: 'justify',
                  typography_typography: 'custom',
                  typography_font_family: 'DM Sans',
                  typography_font_size: { unit: 'px', size: 15 },
                  typography_font_weight: '500',
                  button_text_color: '#FFFFFF',
                  background_color: '#06685F',
                  button_background_hover_color: '#05534C',
                  hover_color: '#FFFFFF',
                  border_radius: { unit: 'px', top: '6', right: '6', bottom: '6', left: '6', isLinked: true },
                  text_padding: { unit: 'px', top: '14', right: '22', bottom: '14', left: '22', isLinked: false },
                },
                elements: [],
              },
            ],
          },
        ],
      },

      // SEÇÃO 3 — Encerramento institucional
      {
        id: 'sec3001c',
        elType: 'container',
        isInner: false,
        settings: {
          content_width: 'boxed',
          boxed_width: { unit: 'px', size: 1140, sizes: [] },
          flex_direction: 'column',
          flex_gap: { column: '8', row: '8', isLinked: true, unit: 'px' },
          background_background: 'classic',
          background_color: '#F4F4F4',
          padding: { unit: 'px', top: '0', right: '24', bottom: '80', left: '24', isLinked: false },
          padding_tablet: { unit: 'px', top: '0', right: '24', bottom: '64', left: '24', isLinked: false },
          padding_mobile: { unit: 'px', top: '8', right: '20', bottom: '56', left: '20', isLinked: false },
        },
        elements: [
          {
            id: 'w301divc',
            elType: 'widget',
            widgetType: 'divider',
            settings: {
              style: 'solid',
              width: { unit: '%', size: 100, sizes: [] },
              color: 'rgba(46, 46, 46, 0.12)',
              weight: { unit: 'px', size: 1, sizes: [] },
              gap: { unit: 'px', size: 12, sizes: [] },
            },
            elements: [],
          },
          {
            id: 'w302txtc',
            elType: 'widget',
            widgetType: 'text-editor',
            settings: {
              editor: `<p>${PAGE_COPY.section3.text}</p>`,
              text_color: '#2E2E2E',
              typography_typography: 'custom',
              typography_font_family: 'DM Sans',
              typography_font_size: { unit: 'px', size: 15 },
              typography_font_size_mobile: { unit: 'px', size: 14 },
              typography_font_weight: '400',
              typography_line_height: { unit: 'em', size: 1.6 },
            },
            elements: [],
          },
          {
            id: 'w303sigc',
            elType: 'widget',
            widgetType: 'heading',
            settings: {
              title: PAGE_COPY.section3.signature,
              header_size: 'p',
              title_color: '#06685F',
              typography_typography: 'custom',
              typography_font_family: 'Lora',
              typography_font_size: { unit: 'px', size: 15 },
              typography_font_size_mobile: { unit: 'px', size: 14 },
              typography_font_weight: '500',
              typography_line_height: { unit: 'em', size: 1.6 },
            },
            elements: [],
          },
        ],
      },
    ],
    page_settings: {
      background_background: 'classic',
      background_color: '#F4F4F4',
      hide_title: 'yes',
    },
    version: '0.4',
    title: 'Contato — Cícera Alves da Silva',
    type: 'page',
  };
}

export async function downloadElementorZip(footerEmail?: string): Promise<void> {
  const zip = new JSZip();
  const templateObj = buildElementorFreeTemplateJson(footerEmail);
  const jsonString = JSON.stringify(templateObj, null, 2);

  // Elementor ("Modelos Salvos -> Importar Modelos") aceita .zip contendo arquivos .json válidos.
  zip.file('contato-cicera-alves-elementor.json', jsonString);

  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  triggerBlobDownload(blob, 'modelo-contato-cicera-alves-elementor.zip');
}

export function downloadElementorJson(footerEmail?: string): void {
  const templateObj = buildElementorFreeTemplateJson(footerEmail);
  const blob = new Blob([JSON.stringify(templateObj, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  triggerBlobDownload(blob, 'contato-cicera-alves-elementor.json');
}
