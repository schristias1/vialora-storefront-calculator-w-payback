"use client";

import { useState } from "react";
import {
  DEFAULTS,
  LAUNCH_FEE,
  buildMonthlySchedule,
  fmtCompact,
  fmtInt,
  fmtUSD,
  splitRevenue,
} from "../lib/model";
import {
  CalculatorIcon,
  CardFeeIcon,
  ChartIcon,
  DollarIcon,
  NoteIcon,
  PencilIcon,
  PeopleIcon,
  PersonIcon,
  TrophyIcon,
  VialoraMark,
} from "./icons";

function ResultCard({ title, data }) {
  return (
    <div className="resultCard">
      <header>{title}</header>
      <div className="resultRow">
        <span className="rIcon">
          <DollarIcon />
        </span>
        <span className="rLabel">Gross Revenue</span>
        <span className="rValue">{fmtUSD(data.gross)}</span>
      </div>
      <div className="resultRow">
        <span className="rIcon">
          <CardFeeIcon />
        </span>
        <span className="rLabel">After Processing Fees</span>
        <span className="rValue">{fmtUSD(data.afterFees)}</span>
      </div>
      <div className="resultRow">
        <span className="rIcon plain">
          <PersonIcon />
        </span>
        <span className="rLabel">
          Your Storefront
          <br />
          Earnings (40%)
        </span>
        <span className="rValue earn">{fmtUSD(data.storefront)}</span>
      </div>
      <div className="resultRow">
        <span className="rIcon plain">
          <PeopleIcon />
        </span>
        <span className="rLabel">Vialora Share (60%)</span>
        <span className="rValue">{fmtUSD(data.vialora)}</span>
      </div>
    </div>
  );
}

export default function StorefrontCalculator() {
  // Draft values live in the inputs; committed values drive every number
  // on the page, so the cards and the monthly table always match.
  const [draft, setDraft] = useState({
    month1Orders: String(DEFAULTS.month1Orders),
    annualOrders: String(DEFAULTS.annualOrders),
    avgOrder: String(DEFAULTS.avgOrder),
  });
  const [inputs, setInputs] = useState(DEFAULTS);

  const parse = (v, fallback) => {
    const n = Number(String(v).replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };

  const calculate = () => {
    setInputs({
      month1Orders: parse(draft.month1Orders, DEFAULTS.month1Orders),
      annualOrders: parse(draft.annualOrders, DEFAULTS.annualOrders),
      avgOrder: parse(draft.avgOrder, DEFAULTS.avgOrder),
    });
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") calculate();
  };

  const month1 = splitRevenue(inputs.month1Orders, inputs.avgOrder);
  const annual = splitRevenue(inputs.annualOrders, inputs.avgOrder);
  const schedule = buildMonthlySchedule(
    inputs.month1Orders,
    inputs.annualOrders,
    inputs.avgOrder
  );

  const isFlat = inputs.annualOrders === inputs.month1Orders * 12;

  return (
    <main className="page">
      {/* ---------- header ---------- */}
      <div className="brandRow">
        <VialoraMark />
        <span className="wordmark">Vialora</span>
      </div>

      <div className="titleRow">
        <span className="titleBadge">
          <CalculatorIcon />
        </span>
        <div>
          <h1>Storefront Revenue Calculator</h1>
          <p className="subtitle">
            Estimate revenue and earning potential from your storefront
          </p>
        </div>
      </div>

      <div className="banner" role="note">
        <span className="dot">i</span>
        <span>
          Example inputs are provided for illustration only. Results not
          guaranteed.
        </span>
      </div>

      {/* ---------- calculator ---------- */}
      <div className="calcGrid">
        <section className="card cardPad" aria-labelledby="inputs-h">
          <div className="cardHead">
            <span className="iconBadge">
              <PencilIcon />
            </span>
            <h2 id="inputs-h">Inputs</h2>
          </div>

          <div className="field">
            <label htmlFor="m1">Month 1 Orders</label>
            <input
              id="m1"
              inputMode="numeric"
              value={draft.month1Orders}
              onChange={(e) =>
                setDraft({ ...draft, month1Orders: e.target.value })
              }
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="field">
            <label htmlFor="annual">Total Annual Orders</label>
            <input
              id="annual"
              inputMode="numeric"
              value={draft.annualOrders}
              onChange={(e) =>
                setDraft({ ...draft, annualOrders: e.target.value })
              }
              onKeyDown={onKeyDown}
            />
          </div>

          <div className="field">
            <label htmlFor="aov">Average Order Amount</label>
            <input
              id="aov"
              inputMode="decimal"
              value={draft.avgOrder}
              onChange={(e) => setDraft({ ...draft, avgOrder: e.target.value })}
              onKeyDown={onKeyDown}
            />
          </div>

          <button className="calcBtn" onClick={calculate} type="button">
            <CalculatorIcon size={20} /> Calculate
          </button>

          <div className="assumptions">
            <span className="dot">
              <NoteIcon />
            </span>
            <span>
              Assumptions: 6% average payment processing fee. Revenue split is
              calculated after processing fees. Typical average order amount
              often ranges from $250–$275 including shipping and handling.
            </span>
          </div>
        </section>

        <section className="card cardPad" aria-labelledby="results-h">
          <div className="cardHead">
            <span className="iconBadge">
              <ChartIcon />
            </span>
            <h2 id="results-h">Revenue &amp; Earning Potential</h2>
          </div>

          <div className="resultsGrid">
            <ResultCard title="Month 1" data={month1} />
            <ResultCard title="Annual" data={annual} />
          </div>

          <div className="callout">
            <TrophyIcon />
            <span>
              At this pace, your storefront could generate over{" "}
              <span className="big">{fmtCompact(annual.storefront)}</span> in
              annual earnings.
            </span>
          </div>
        </section>
      </div>

      {/* ---------- monthly detail ---------- */}
      <section className="section" aria-labelledby="monthly-h">
        <p className="eyebrow">12-Month Model &mdash; Fee Paid Back From Payouts</p>
        <h2 className="sectionTitle" id="monthly-h">
          Monthly Detail
        </h2>
        <p className="sectionSub">
          Month-by-month view of the same numbers as the calculator above.
          Nothing is paid up front — the one-time {fmtUSD(LAUNCH_FEE)} launch
          fee is paid back from your 40% payouts, starting in Month 1, until
          it is fully recouped. After that, you keep your full 40% and there
          are no inventory, fulfillment, or platform fees.
        </p>

        <div className="tableWrap">
          <table className="monthly">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">Orders</th>
                <th scope="col">Gross Revenue</th>
                <th scope="col">After Processing Fees</th>
                <th scope="col">Your Earnings (40%)</th>
                <th scope="col">Launch Fee Payback</th>
                <th scope="col">Net to You</th>
                <th scope="col">Cumulative Net</th>
              </tr>
            </thead>
            <tbody>
              {schedule.months.map((m) => (
                <tr key={m.month} className={m.payback > 0 ? "launchRow" : ""}>
                  <td>
                    Month {m.month}
                    {m.payback > 0 ? " \u2022 Payback" : ""}
                  </td>
                  <td>{fmtInt(m.orders)}</td>
                  <td>{fmtUSD(m.gross)}</td>
                  <td>{fmtUSD(m.afterFees)}</td>
                  <td>{fmtUSD(m.storefront)}</td>
                  <td className={m.payback ? "neg" : ""}>
                    {m.payback ? fmtUSD(-m.payback) : "\u2014"}
                  </td>
                  <td className={m.net >= 0 ? "pos" : "neg"}>{fmtUSD(m.net)}</td>
                  <td className={m.cumulative >= 0 ? "pos" : "neg"}>
                    {fmtUSD(m.cumulative)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>Year 1 Total</td>
                <td>{fmtInt(schedule.totals.orders)}</td>
                <td>{fmtUSD(schedule.totals.gross)}</td>
                <td>{fmtUSD(schedule.totals.afterFees)}</td>
                <td>{fmtUSD(schedule.totals.storefront)}</td>
                <td>{fmtUSD(-schedule.totals.payback)}</td>
                <td className="pos">{fmtUSD(schedule.totals.net)}</td>
                <td className="pos">
                  {fmtUSD(schedule.months[11].cumulative)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="tableFootnote">
          {schedule.feeRemaining <= 0
            ? `The ${fmtUSD(LAUNCH_FEE)} launch fee is fully paid back in Month ${
                schedule.months.find((m) => m.feeRemaining <= 0)?.month
              }; every month after that you keep your full 40% share.`
            : `At these volumes, ${fmtUSD(
                schedule.feeRemaining
              )} of the launch fee remains to be paid back after Month 12.`}{" "}
          {isFlat
            ? "Orders are held steady at the Month 1 level because Total Annual Orders equals 12 × Month 1 Orders."
            : "Orders ramp in a straight line from your Month 1 figure so that the 12 months sum exactly to your Total Annual Orders."}{" "}
          Vialora covers COGS and operating costs from its 60% share; those
          costs are not deducted before the revenue split.
        </p>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="section" aria-labelledby="hiw-h">
        <p className="eyebrow">How It Works</p>
        <h2 className="sectionTitle" id="hiw-h">
          What the inputs mean and how the math flows
        </h2>
        <p className="sectionSub">
          Three inputs drive everything on this page. Change any of them and
          press Calculate — the Month 1 card, the Annual card, and the
          12-month table all update from the same model.
        </p>

        <div className="hiwGrid">
          <div className="hiwCard">
            <h3>
              <span className="hiwDot" /> Month 1 Orders
            </h3>
            <p>
              The number of orders you expect your storefront to process in its
              first month. This drives the Month 1 card and sets the starting
              point of the 12-month model.
            </p>
          </div>
          <div className="hiwCard">
            <h3>
              <span className="hiwDot" /> Total Annual Orders
            </h3>
            <p>
              Your expected order volume across the full first year. The
              monthly table spreads this total across 12 months, starting from
              your Month 1 figure and ramping in a straight line so the year
              sums exactly to this number.
            </p>
          </div>
          <div className="hiwCard">
            <h3>
              <span className="hiwDot" /> Average Order Amount
            </h3>
            <p>
              The average dollar value of a single order, including shipping
              and handling. Typical storefronts run in the $250–$275 range.
              Orders × average order amount = gross revenue.
            </p>
          </div>
        </div>

        <div className="flowCard">
          <h3>The math, step by step — using your Month 1 numbers</h3>
          <div className="flowStrip">
            <div className="flowStep">
              <div className="v">{fmtUSD(month1.gross)}</div>
              <div className="l">
                Gross revenue
                <br />
                {fmtInt(month1.orders)} orders × {fmtUSD(inputs.avgOrder)}
              </div>
            </div>
            <span className="flowArrow" aria-hidden="true">
              &rarr;
            </span>
            <div className="flowStep">
              <div className="v">{fmtUSD(month1.afterFees - month1.gross)}</div>
              <div className="l">
                Processing fees
                <br />
                6% average
              </div>
            </div>
            <span className="flowArrow" aria-hidden="true">
              &rarr;
            </span>
            <div className="flowStep">
              <div className="v">{fmtUSD(month1.afterFees)}</div>
              <div className="l">
                Amount split
                <br />
                Vialora 60% | You 40%
              </div>
            </div>
            <span className="flowArrow" aria-hidden="true">
              &rarr;
            </span>
            <div className="flowStep hilite">
              <div className="v">{fmtUSD(month1.storefront)}</div>
              <div className="l">Your storefront (40%)</div>
            </div>
          </div>
          <p className="flowNote">
            The revenue split is calculated after payment processing fees.
            Nothing is due up front — the one-time {fmtUSD(LAUNCH_FEE)} launch
            fee is recouped from your 40% payouts starting in Month 1, and once
            it is fully paid back you keep your entire share. Inventory,
            fulfillment, and platform costs are covered by Vialora from its 60%
            share, and revenue is paid out bi-weekly.
          </p>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="footer">
        <VialoraMark size={22} />
      </footer>
    </main>
  );
}
