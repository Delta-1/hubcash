export const accountLabel = account =>
  `${account.name} (${account.mode === 'live' ? 'produção' : 'teste'})`;

export const appLabel = app =>
  [app.name, app.customerLabel].filter(Boolean).join(' · ');
