// "1 hr 10 min", "25 min". Over half an hour we round to five: traffic makes anything finer meaningless.
export const mins = (m) => {
  const n = m > 30 ? Math.round(m / 5) * 5 : Math.max(1, Math.round(m));
  return n < 60 ? `${n} min` : `${Math.floor(n / 60)} hr${n % 60 ? ` ${n % 60} min` : ''}`;
};
