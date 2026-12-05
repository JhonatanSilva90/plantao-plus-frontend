import { PickerDay } from "@mui/x-date-pickers/PickerDay";
import type { PickerDayProps } from "@mui/x-date-pickers/PickerDay";

interface ShiftCalendarDayProps extends PickerDayProps {
  shiftColors: string[];
}

export function ShiftCalendarDay({
  shiftColors,
  ...props
}: ShiftCalendarDayProps) {
  const dotPositions = shiftColors.map(
    (_, index) =>
      `calc(50% + ${(index - (shiftColors.length - 1) / 2) * 8}px) calc(100% - 4px)`,
  );

  return (
    <PickerDay
      {...props}
      sx={[
        ...(Array.isArray(props.sx) ? props.sx : props.sx ? [props.sx] : []),
        {
          backgroundImage: shiftColors
            .map(
              (color) =>
                `radial-gradient(circle, ${color} 2.5px, transparent 2.5px)`,
            )
            .join(", "),
          backgroundRepeat: "no-repeat",
          backgroundPosition: dotPositions.join(", "),
          backgroundSize: shiftColors.map(() => "5px 5px").join(", "),
        },
      ]}
    />
  );
}
