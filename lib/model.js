// Vialora Storefront Partnership — revenue model
// Single source of truth so the calculator cards and the
// 12-month detail table always agree.

export const PROCESSING_FEE_RATE = 0.06; // 6% average payment processing fee
export const STOREFRONT_SHARE = 0.4; // Your storefront keeps 40%
export const VIALORA_SHARE = 0.6; // Vialora's share (covers COGS + ops)
export const LAUNCH_FEE = 7500; // One-time launch fee, recouped from the 40% payouts

export const DEFAULTS = {
  month1Orders: 50,
  annualOrders: 1000,
  avgOrder: 250,
};

// Core split for a given number of orders at a given average order amount.
export function splitRevenue(orders, avgOrder) {
  const gross = orders * avgOrder;
  const afterFees = gross * (1 - PROCESSING_FEE_RATE);
  const storefront = afterFees * STOREFRONT_SHARE;
  const vialora = afterFees * VIALORA_SHARE;
  return { orders, gross, afterFees, storefront, vialora };
}

// Distribute annual orders across 12 months as a straight-line ramp that
// starts at Month 1 orders and sums exactly to the annual total.
// If annual = 12 x month 1, every month is flat.
export function buildOrderRamp(month1Orders, annualOrders) {
  const g = (annualOrders - 12 * month1Orders) / 66; // sum of (m-1) for m=1..12 is 66
  const raw = Array.from({ length: 12 }, (_, i) =>
    Math.max(0, Math.round(month1Orders + i * g))
  );
  // Nudge the final month so the ramp sums exactly to the annual total.
  const sumFirst11 = raw.slice(0, 11).reduce((a, b) => a + b, 0);
  raw[11] = Math.max(0, annualOrders - sumFirst11);
  return raw;
}

// Full 12-month schedule. The one-time launch fee is NOT paid up front —
// it is recouped from the storefront's 40% payouts, starting in Month 1,
// until the full amount is paid back.
export function buildMonthlySchedule(month1Orders, annualOrders, avgOrder) {
  const ramp = buildOrderRamp(month1Orders, annualOrders);
  let cumulative = 0;
  let feeRemaining = LAUNCH_FEE;
  const months = ramp.map((orders, i) => {
    const s = splitRevenue(orders, avgOrder);
    const payback = Math.min(s.storefront, feeRemaining);
    feeRemaining -= payback;
    const net = s.storefront - payback;
    cumulative += net;
    return {
      month: i + 1,
      orders,
      gross: s.gross,
      afterFees: s.afterFees,
      storefront: s.storefront,
      vialora: s.vialora,
      payback,
      feeRemaining,
      net,
      cumulative,
    };
  });

  const totals = months.reduce(
    (t, m) => ({
      orders: t.orders + m.orders,
      gross: t.gross + m.gross,
      afterFees: t.afterFees + m.afterFees,
      storefront: t.storefront + m.storefront,
      vialora: t.vialora + m.vialora,
      payback: t.payback + m.payback,
      net: t.net + m.net,
    }),
    { orders: 0, gross: 0, afterFees: 0, storefront: 0, vialora: 0, payback: 0, net: 0 }
  );

  return { months, totals, feeRemaining };
}

export function fmtUSD(n) {
  const rounded = Math.round(n);
  const sign = rounded < 0 ? "\u2212" : "";
  return sign + "$" + Math.abs(rounded).toLocaleString("en-US");
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString("en-US");
}

// Compact form for the callout, e.g. $1.07M
export function fmtCompact(n) {
  if (Math.abs(n) >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (Math.abs(n) >= 1_000) return "$" + Math.round(n / 1000) + "K";
  return fmtUSD(n);
}
