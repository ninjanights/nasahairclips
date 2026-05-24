import React, { useState } from "react";
import { Search } from "lucide-react";

import { FIRST_APOD_DATE } from "../constants/apod";

function IdDatePicker({ setDateParam, totalCount, setYear, setMonth, setDay }) {
  const [dayNumber, setDayNumber] = useState("");

  const handleChange = (e) => {
    let value = parseInt(e.target.value, 10);
    if (isNaN(value)) {
      setDayNumber("");
      return;
    }
    if (value < 1) value = 1;
    if (value > totalCount) value = totalCount;

    setDayNumber(value);
  };

  const handleSetDate = () => {
    const targetDate = new Date(FIRST_APOD_DATE);
    targetDate.setDate(FIRST_APOD_DATE.getDate() + (dayNumber - 1));

    const formatted = targetDate.toISOString().slice(0, 10);
    setDateParam(formatted);

    setYear(targetDate.getFullYear());
    setMonth(targetDate.getMonth() + 1);
    setDay(targetDate.getDate());
  };

  return (
    <div className="idDatePicker">
      <div className="idHolder">
        <label className="labelIdInput">
          <span className="secText">See post by day count: </span>
        </label>

        <div className="byDayAndSearchBtn">
          <input
            className="idInputField"
            type="number"
            min="1"
            max={totalCount}
            value={dayNumber}
            onChange={handleChange}
            onFocus={() => setDayNumber("")}
            placeholder={`from 1 to ${totalCount}th days`}
          />
          <button className="handleIdBtn" onClick={handleSetDate}>
            <Search className="findImg" />
          </button>
        </div>
      </div>
    </div>
  );
}

export { IdDatePicker };
