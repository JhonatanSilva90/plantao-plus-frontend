import { DateCalendar } from "@mui/x-date-pickers";
import type { PickerDayProps } from "@mui/x-date-pickers/PickerDay";
import dayjs from "dayjs";
import { useCallback, useEffect, useState } from "react";
import { getShifts } from "../../../services/shiftService";
import type { Shift } from "../../../types/shift";
import { getHospitals } from "../../../services/hospitalService";
import type { Hospital } from "../../../types/hospital";
import { ShiftList } from "./ShiftList";
import { ShiftCalendarDay } from "./ShiftCalendarDay";
import styles from "./CalendarGrid.module.scss";

export function CalendarGrid() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(dayjs());
  const [displayedMonth, setDisplayedMonth] = useState(dayjs());
  useEffect(() => {
    getShifts().then(setShifts);
    getHospitals().then(setHospitals);
  }, []);

  const DayWithShifts = useCallback(
    (props: PickerDayProps) => {
      const hospitalIds = [
        ...new Set(
          shifts
            .filter(
              (shift) =>
                shift.status !== "TRANSFERRED" &&
                shift.status !== "CANCELLED" &&
                dayjs(shift.startAt).isSame(props.day, "day"),
            )
            .map((shift) => shift.hospitalId),
        ),
      ];

      const shiftColors = hospitalIds
        .map((id) => hospitals.find((hospital) => hospital.id === id)?.color)
        .filter((color): color is string => Boolean(color));
      return <ShiftCalendarDay {...props} shiftColors={shiftColors} />;
    },
    [shifts, hospitals],
  );
  const monthlyShifts = shifts
    .filter(
      (shift) =>
        shift.status !== "TRANSFERRED" &&
        shift.status !== "CANCELLED" &&
        dayjs(shift.startAt).isSame(displayedMonth, "month"),
    )
    .sort((a, b) => dayjs(a.startAt).valueOf() - dayjs(b.startAt).valueOf());

  return (
    <div className={styles.calendarContainer}>
      <DateCalendar
        sx={{
          "& .MuiPickersCalendarHeader-label": {
            textTransform: "capitalize",
          },
        }}
        value={selectedDate}
        onChange={(newDate) => {
          setSelectedDate(newDate);
          if (newDate) {
            setDisplayedMonth(newDate);
          }
        }}
        onMonthChange={(newMonth) => setDisplayedMonth(newMonth)}
        slots={{ day: DayWithShifts }}
      />
      <ShiftList
        shifts={monthlyShifts}
        hospitals={hospitals}
        displayedMonth={displayedMonth}
      />
    </div>
  );
}
