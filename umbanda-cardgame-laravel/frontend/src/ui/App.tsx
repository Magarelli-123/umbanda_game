import React from 'react';
import { TerreiraScene } from '../three/TerreiraScene';
import { useI18n } from '../util/i18n';

export const App: React.FC = () => {
  const t = useI18n();
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', height: '100vh' }}>
      <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <strong>Umbanda Card Game</strong> · <span>{t('ui.beta_notice')}</span>
      </header>
      <main style={{ position: 'relative' }}>
        <TerreiraScene />
      </main>
    </div>
  );
};

