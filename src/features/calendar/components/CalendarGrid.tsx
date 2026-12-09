import { DateCalendar } from "@mui/x-date-pickers";
import type { PickerDayProps } from "@mui/x-date-pickers/PickerDay";
import { Button, Dialog, DialogContent } from "@mui/material";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import dayjs from "dayjs";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createShift,
  deleteShift,
  getShifts,
  updateShift,
} from "../../../services/shiftService";
import type { ShiftFormData } from "../../shifts/schemas/shiftSchema";
import type { Shift, PaymentRecipient } from "../../../types/shift";
import { getHospitals } from "../../../services/hospitalService";
import type { Hospital } from "../../../types/hospital";
import { ShiftList } from "./ShiftList";
import { ShiftCalendarDay } from "./ShiftCalendarDay";
import styles from "./CalendarGrid.module.scss";
import { ShiftForm } from "../../shifts/components/ShiftForm";

export function CalendarGrid() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(dayjs());
  const [displayedMonth, setDisplayedMonth] = useState(dayjs());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);

  useEffect(() => {
    getShifts().then(setShifts);
    getHospitals().then(setHospitals);
  }, []);

  const editingInitialValues = useMemo<ShiftFormData | undefined>(() => {
    if (!editingShift) {
      return undefined;
    }

    return {
      hospitalId: editingShift.hospitalId,
      startDate: dayjs(editingShift.startAt).format("YYYY-MM-DD"),
      startTime: dayjs(editingShift.startAt).format("HH:mm"),
      endDate: dayjs(editingShift.endAt).format("YYYY-MM-DD"),
      endTime: dayjs(editingShift.endAt).format("HH:mm"),
      amount: editingShift.amount,
      notes: editingShift.notes ?? "",
    };
  }, [editingShift]);

  const handleOpenForm = () => {
    setEditingShift(null);
    setIsFormOpen(true);
  };

  const handleDeleteShift = async (shiftId: string) => {
    await deleteShift(shiftId);

    setShifts((previousShifts) =>
      previousShifts.filter((shift) => shift.id !== shiftId),
    );
  };

  const DayWithShifts = useCallback(
    (props: PickerDayProps) => {
      const hospitalIds = [
        ...new Set(
          shifts
            .filter(
              (shift) =>
                shift.status !== "TRANSFERRED" &&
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
        dayjs(shift.startAt).isSame(displayedMonth, "month"),
    )
    .sort((a, b) => dayjs(a.startAt).valueOf() - dayjs(b.startAt).valueOf());

  const handleTransferShift = async (
    shift: Shift,
    observation: string,
    paymentRecipient: PaymentRecipient,
  ) => {
    const transferNote = observation.trim();

    const updatedNotes = [
      shift.notes?.trim(),
      transferNote ? `Transferência: ${transferNote}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const updatedShift: Shift = {
      ...shift,
      status: "TRANSFERRED",
      paymentRecipient,
      notes: updatedNotes || undefined,
      updatedAt: new Date().toISOString(),
    };

    const savedShift = await updateShift(updatedShift);

    setShifts((previousShifts) =>
      previousShifts.map((item) =>
        item.id === savedShift.id ? savedShift : item,
      ),
    );
  };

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
      <Button
        variant="contained"
        fullWidth
        startIcon={<AddOutlinedIcon />}
        onClick={handleOpenForm}
      >
        Adicionar plantão
      </Button>
      <Dialog
        open={isFormOpen}
        onClose={() => {
          setEditingShift(null);
          setIsFormOpen(false);
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogContent>
          <ShiftForm
            initialDate={
              selectedDate?.format("YYYY-MM-DD") ?? dayjs().format("YYYY-MM-DD")
            }
            initialValues={editingInitialValues}
            onSubmit={async (data) => {
              const now = new Date().toISOString();

              if (editingShift) {
                const updatedShift: Shift = {
                  ...editingShift,
                  hospitalId: data.hospitalId,
                  startAt: `${data.startDate}T${data.startTime}:00`,
                  endAt: `${data.endDate}T${data.endTime}:00`,
                  amount: data.amount,
                  notes: data.notes,
                  updatedAt: now,
                };

                const savedShift = await updateShift(updatedShift);

                setShifts((previousShifts) =>
                  previousShifts.map((shift) =>
                    shift.id === savedShift.id ? savedShift : shift,
                  ),
                );
              } else {
                const newShift: Shift = {
                  id: crypto.randomUUID(),
                  hospitalId: data.hospitalId,
                  startAt: `${data.startDate}T${data.startTime}:00`,
                  endAt: `${data.endDate}T${data.endTime}:00`,
                  amount: data.amount,
                  status: "SCHEDULED",
                  notes: data.notes,
                  createdAt: now,
                  updatedAt: now,
                };

                const createdShift = await createShift(newShift);

                setShifts((previousShifts) => [
                  ...previousShifts,
                  createdShift,
                ]);
              }

              setEditingShift(null);
              setIsFormOpen(false);
            }}
            onCancel={() => {
              setEditingShift(null);
              setIsFormOpen(false);
            }}
          />
        </DialogContent>
      </Dialog>
      <ShiftList
        shifts={monthlyShifts}
        hospitals={hospitals}
        displayedMonth={displayedMonth}
        onEdit={(shift) => {
          setEditingShift(shift);
          setIsFormOpen(true);
        }}
        onDelete={handleDeleteShift}
        onTransfer={handleTransferShift}
      />
    </div>
  );
}
