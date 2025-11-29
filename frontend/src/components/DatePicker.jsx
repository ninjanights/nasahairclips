import { useState, useEffect } from "react";

function DatePicker({ onSubmit, setYear, setMonth, setDay, year, month, day }) {
  const [weekData, setWeekData] = useState(null);

  // Year Selector Component
  function YearSelector({ year, setYear }) {
    const currentYear = new Date().getFullYear();
    const allYears = Array.from(
      { length: currentYear - 1995 + 1 },
      (_, i) => currentYear - i
    );

    const [pageIdx, setPageIdx] = useState(0);
    const yearsPerPage = 7;
    const max_page = Math.floor(allYears.length / yearsPerPage);

    const pagedYears = allYears.slice(
      pageIdx * yearsPerPage,
      (pageIdx + 1) * yearsPerPage
    );

    // year scroll Component
    return (
      <div className="yearSec">
        <button
          className="btnYear"
          onClick={() => {
            setPageIdx((prev) => Math.max(prev - 1, 0));
          }}
          disabled={pageIdx === 0}
        >
          <img className="prevYBtn" src={"/upArrow.svg"} />
        </button>
        <div className="holdingY">
          {pagedYears.map((y) => (
            <button
              className={`yearsItem ${year === y ? "activeYear" : ""}`}
              key={y}
              onClick={() => setYear(y)}
            >
              {y}
            </button>
          ))}
        </div>

        <button
          className="btnYear"
          onClick={() => setPageIdx((prev) => Math.min(prev + 1, max_page))}
          disabled={(pageIdx + 1) * yearsPerPage >= allYears.length}
        >
          <img className="nextYBtn" src={"/upArrow.svg"} />
        </button>
      </div>
    );
  }

  // generate weeks fn
  function generateWeeks(year, month) {
    const weeks = [];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayId = new Date(year, month, 1).getDay();

    let currentWeek = new Array(7).fill(null);
    let dateCount = 1;

    for (let i = firstDayId; i < 7; i++) {
      currentWeek[i] = dateCount++;
    }
    weeks.push(currentWeek);

    // fill nexts
    while (dateCount <= daysInMonth) {
      const week = new Array(7).fill(null);
      for (let i = 0; i < 7 && dateCount <= daysInMonth; i++) {
        week[i] = dateCount++;
      }
      weeks.push(week);
    }
    return weeks;
  }

  // generate weeks
  useEffect(() => {
    if (year && month !== null) {
      const weekArrays = generateWeeks(year, month);
      setWeekData(weekArrays);
    }
  }, [year, month]);

  return (
    <div className="controlContainer">
      <div className="calendarBox">
        <YearSelector year={year} setYear={setYear} />

        {/* month */}
        <div className="holdingM">
          {[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ].map((m, i) => (
            <button
              key={m}
              className={`monthsItem ${month === i ? "activeMonth" : ""}`}
              onClick={() => {
                setMonth(i);
              }}
            >
              {m}
            </button>
          ))}
        </div>

        {/* days */}
        <div>
          {weekData && (
            <div className="calendar">
              <ul className="calendarDays">
                <li className="eachCalendarRow">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (d) => (
                      <span className="eachDayBox dayName" key={d}>
                        {d}
                      </span>
                    )
                  )}
                </li>
              </ul>
              <ul className="calendarDays">
                {weekData.map((week, i) => (
                  <li key={i} className="eachCalendarRow">
                    {week.map((d, j) => (
                      <span
                        key={j}
                        className={`eachDayBox ${d === day ? "activeDay" : ""}
                      ${d !== null ? "notEmpty" : ""}`}
                        onClick={() => setDay(d)}
                      >
                        {d ? <p>{d}</p> : ""}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { DatePicker };
