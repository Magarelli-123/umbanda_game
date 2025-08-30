const dict = {
  'pt-BR': {
    ui: {
      beta_notice: 'Protótipo educativo — conteúdo com respeito e fontes.'
    }
  },
  'en-US': {
    ui: {
      beta_notice: 'Educational prototype — respectful, sourced content.'
    }
  }
};

export function useI18n(locale: 'pt-BR' | 'en-US' = 'pt-BR') {
  return (key: string): string => {
    const [ns, name] = key.split('.');
    // @ts-ignore simple lookup
    return dict[locale]?.[ns]?.[name] ?? key;
  };
}

