import { CSSProperties } from 'react';

export const colors = {
  primary: '#2563eb',
  primaryDark: '#1d4ed8',
  secondary: '#64748b',
  background: '#f8fafc',
  white: '#ffffff',
  border: '#e2e8f0',
  text: '#1e293b',
  textLight: '#64748b',
  success: '#16a34a',
  danger: '#dc2626',
  shadow: '0 1px 3px rgba(0,0,0,0.1)',
  shadowMd: '0 4px 6px rgba(0,0,0,0.1)',
};

export const layout = {
  maxWidth: 1200,
  headerHeight: 64,
  footerHeight: 56,
};

export const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: colors.background,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: colors.text,
  },
  main: {
    flex: 1,
    maxWidth: layout.maxWidth,
    width: '100%',
    margin: '0 auto',
    padding: '24px 16px',
    paddingBottom: layout.footerHeight + 24,
    boxSizing: 'border-box',
  },
  header: {
    backgroundColor: colors.white,
    borderBottom: `1px solid ${colors.border}`,
    boxShadow: colors.shadow,
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  headerInner: {
    maxWidth: layout.maxWidth,
    margin: '0 auto',
    padding: '0 16px',
    height: layout.headerHeight,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: colors.primary,
    textDecoration: 'none',
  },
  nav: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  },
  navLink: {
    color: colors.text,
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '0.95rem',
    transition: 'color 0.2s',
  },
  footer: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: layout.footerHeight,
    backgroundColor: colors.white,
    borderTop: `1px solid ${colors.border}`,
    boxShadow: '0 -2px 8px rgba(0,0,0,0.06)',
    zIndex: 100,
  },
  footerInner: {
    maxWidth: layout.maxWidth,
    margin: '0 auto',
    padding: '0 16px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerCartLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    color: colors.text,
    fontWeight: 600,
  },
  badge: {
    backgroundColor: colors.primary,
    color: colors.white,
    borderRadius: '999px',
    padding: '2px 10px',
    fontSize: '0.85rem',
    fontWeight: 600,
    animation: 'pulse 0.3s ease',
  },
  pageTitle: {
    fontSize: '1.75rem',
    fontWeight: 700,
    marginBottom: '24px',
    marginTop: 0,
  },
  filterBar: {
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '24px',
    boxShadow: colors.shadow,
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    alignItems: 'center',
  },
  filterGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
  },
  filterLabel: {
    fontWeight: 600,
    fontSize: '0.9rem',
    marginRight: '4px',
  },
  categoryChip: {
    padding: '6px 14px',
    borderRadius: '999px',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.white,
    cursor: 'pointer',
    fontSize: '0.85rem',
    transition: 'all 0.2s',
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    color: colors.white,
    borderColor: colors.primary,
  },
  select: {
    padding: '8px 12px',
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    fontSize: '0.9rem',
    backgroundColor: colors.white,
    cursor: 'pointer',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: colors.shadow,
    transition: 'transform 0.2s, box-shadow 0.2s',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    backgroundColor: colors.border,
  },
  cardBody: {
    padding: '16px',
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    margin: '0 0 8px 0',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  cardPrice: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: colors.primary,
    margin: 0,
  },
  detailContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  detailImage: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'contain',
    borderRadius: '12px',
    backgroundColor: colors.white,
    boxShadow: colors.shadow,
  },
  detailTitle: {
    fontSize: '2rem',
    fontWeight: 700,
    margin: '0 0 12px 0',
  },
  detailPrice: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: colors.primary,
    margin: '0 0 16px 0',
  },
  detailDescription: {
    fontSize: '1rem',
    lineHeight: 1.6,
    color: colors.textLight,
    margin: '0 0 24px 0',
  },
  button: {
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    color: colors.white,
  },
  buttonSecondary: {
    backgroundColor: colors.white,
    color: colors.text,
    border: `1px solid ${colors.border}`,
  },
  buttonDanger: {
    backgroundColor: colors.danger,
    color: colors.white,
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: colors.primary,
    textDecoration: 'none',
    fontWeight: 500,
    marginBottom: '20px',
  },
  cartList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  cartItem: {
    display: 'flex',
    gap: '16px',
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '16px',
    boxShadow: colors.shadow,
    alignItems: 'center',
    animation: 'slideIn 0.3s ease',
  },
  cartItemImage: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px',
    flexShrink: 0,
  },
  cartItemInfo: {
    flex: 1,
    minWidth: 0,
  },
  cartItemTitle: {
    fontWeight: 600,
    margin: '0 0 4px 0',
  },
  cartItemPrice: {
    color: colors.primary,
    fontWeight: 600,
    margin: 0,
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  quantityBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.white,
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    textAlign: 'center',
    padding: '48px 16px',
    color: colors.textLight,
  },
  loading: {
    textAlign: 'center',
    padding: '48px',
    color: colors.textLight,
  },
  error: {
    textAlign: 'center',
    padding: '24px',
    color: colors.danger,
    backgroundColor: '#fef2f2',
    borderRadius: '8px',
  },
  cartSummary: {
    backgroundColor: colors.white,
    borderRadius: '12px',
    padding: '20px',
    marginTop: '24px',
    boxShadow: colors.shadow,
  },
  addedAnimation: {
    animation: 'addedToCart 0.5s ease',
  },
};

export const globalCSS = `
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-12px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes addedToCart {
    0% { transform: scale(1); }
    30% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .page-enter {
    animation: fadeIn 0.3s ease;
  }
  a:hover { opacity: 0.85; }
  button:hover { opacity: 0.9; }
  button:active { transform: scale(0.98); }
  @media (min-width: 768px) {
    .detail-layout {
      flex-direction: row !important;
    }
    .detail-layout > div:first-child {
      flex: 1;
    }
    .detail-layout > div:last-child {
      flex: 1;
    }
  }
`;
