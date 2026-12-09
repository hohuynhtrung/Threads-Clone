import { useMemo } from "react";
import { useTranslation } from "react-i18next";

const TICKS = [3, 2, 1, 0];
const TOP = 16;
const BOTTOM = 196;
const LEFT = 36;
const RIGHT = 690;

const yOf = (value) => BOTTOM - ((BOTTOM - TOP) * value) / 3;

function InsightsChart() {
  const { i18n } = useTranslation();

  const [from, to] = useMemo(() => {
    const format = new Intl.DateTimeFormat(i18n.resolvedLanguage, {
      month: "short",
      day: "numeric",
    });
    const end = new Date();
    const start = new Date(end.getTime() - 29 * 24 * 60 * 60 * 1000);
    return [format.format(start), format.format(end)];
  }, [i18n.resolvedLanguage]);

  return (
    <svg
      viewBox="0 0 700 236"
      role="img"
      aria-label="Chart"
      className="text-muted-foreground h-auto w-full"
    >
      {TICKS.map((tick) => (
        <g key={tick}>
          <line
            x1={LEFT}
            x2={RIGHT}
            y1={yOf(tick)}
            y2={yOf(tick)}
            stroke="currentColor"
            strokeOpacity="0.2"
          />
          <text x="6" y={yOf(tick) + 4} fontSize="13" fill="currentColor">
            {tick}
          </text>
        </g>
      ))}

      <line
        x1={LEFT}
        x2={RIGHT}
        y1={yOf(0)}
        y2={yOf(0)}
        stroke="var(--foreground)"
        strokeWidth="2"
      />

      <text x={LEFT + 6} y="226" fontSize="13" fill="currentColor">
        {from}
      </text>
      <text
        x={RIGHT - 6}
        y="226"
        fontSize="13"
        textAnchor="end"
        fill="currentColor"
      >
        {to}
      </text>
    </svg>
  );
}

export default InsightsChart;
