import { useMemo } from "react";
import { useTranslation } from "react-i18next";

const TYPES = [
  { key: "followers", value: "0", change: "0%" },
  { key: "nonFollowers", value: "0", change: "0%" },
];

function useTimeZoneLabel() {
  return useMemo(() => {
    const offset = -new Date().getTimezoneOffset() / 60;
    const sign = offset >= 0 ? "+" : "-";
    const abs = Math.abs(offset);
    const hours = Math.floor(abs);
    const minutes = Math.round((abs - hours) * 60);
    return `GMT${sign}${hours}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""}`;
  }, []);
}

function ViewerTypes({ slots = [] }) {
  const { t } = useTranslation();
  const timeZone = useTimeZoneLabel();

  return (
    <div>
      <h4 className="mt-10 text-[17px] font-semibold">
        {t("insights.viewerTypes")}
      </h4>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TYPES.map((type) => (
          <div key={type.key} className="bg-muted/30 rounded-2xl border p-4">
            <span className="text-muted-foreground block text-[15px] font-medium">
              {t(`insights.viewerTypeLabels.${type.key}`)}
            </span>
            <span className="mt-1 block text-[22px] leading-tight font-bold">
              {type.value}
            </span>
            <span className="text-muted-foreground mt-1 block text-[15px]">
              {type.change}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 grid sm:grid-cols-2 sm:gap-3">
        <div className="sm:col-start-2 sm:px-4">
          <h4 className="text-[17px] font-semibold">
            {t("insights.mostActive")}
          </h4>
          <p className="text-muted-foreground mt-1 text-[13px]">
            {t("insights.timeZoneNote", { zone: timeZone })}
          </p>

          {slots.length === 0 ? (
            <p className="text-muted-foreground mt-5 text-[15px]">
              {t("insights.noData")}
            </p>
          ) : (
            <ul className="mt-5 space-y-5">
              {slots.map((slot) => (
                <li key={`${slot.day}-${slot.time}`}>
                  <p className="text-[17px] font-semibold">{slot.day}</p>
                  <p className="text-[17px]">
                    {slot.time}
                    <span className="text-muted-foreground">
                      {" "}
                      · {t("insights.viewersCount", { count: slot.viewers })}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewerTypes;
