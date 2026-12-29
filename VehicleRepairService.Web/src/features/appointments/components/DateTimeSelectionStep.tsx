import { useEffect, useState } from "react";
import { CalendarDays, Clock } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPersianNumber } from "@/lib/formatters";

type DateTimeSelectionStepProps = {
  selectedDateTime: string | null;
  onSelect: (dateTime: string) => void;
};

const hours = Array.from({ length: 10 }, (_, i) =>
  String(i + 8).padStart(2, "0"),
);

const minutes = ["00", "30"];

function getStartOfToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function formatPersianDate(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    dateStyle: "full",
  }).format(date);
}

export function DateTimeSelectionStep({
  selectedDateTime,
  onSelect,
}: DateTimeSelectionStepProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedHour, setSelectedHour] = useState("");
  const [selectedMinute, setSelectedMinute] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedDateTime) {
      setSelectedDate(undefined);
      setSelectedHour("");
      setSelectedMinute("");
      return;
    }

    const date = new Date(selectedDateTime);

    if (!Number.isNaN(date.getTime())) {
      setSelectedDate(date);
      setSelectedHour(String(date.getHours()).padStart(2, "0"));
      setSelectedMinute(String(date.getMinutes()).padStart(2, "0"));
    }
  }, [selectedDateTime]);

  function commitDateTime(date?: Date, hour?: string, minute?: string) {
    if (!date || !hour || !minute) {
      return;
    }

    const dateTime = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      Number(hour),
      Number(minute),
    );

    if (dateTime.getTime() <= Date.now()) {
      setError("لطفاً تاریخ و ساعت آینده را انتخاب کنید.");
      return;
    }

    setError("");
    onSelect(dateTime.toISOString());
  }

  function handleDateSelect(date?: Date) {
    setSelectedDate(date);
    setError("");
    commitDateTime(date, selectedHour, selectedMinute);
  }

  function handleHourChange(hour: string) {
    setSelectedHour(hour);
    setError("");
    commitDateTime(selectedDate, hour, selectedMinute);
  }

  function handleMinuteChange(minute: string) {
    setSelectedMinute(minute);
    setError("");
    commitDateTime(selectedDate, selectedHour, minute);
  }

  return (
    <div className="mx-auto max-w-md space-y-5">
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium">
          <CalendarDays className="size-4 text-primary" />
          تاریخ مراجعه
        </label>

        <Popover>
          <PopoverTrigger className="flex h-11 w-full items-center justify-between rounded-lg border border-input bg-background px-3 text-sm outline-none hover:bg-accent focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50">
            <span className={selectedDate ? "" : "text-muted-foreground"}>
              {selectedDate ? formatPersianDate(selectedDate) : "انتخاب تاریخ"}
            </span>
            <CalendarDays className="size-4 text-muted-foreground" />
          </PopoverTrigger>

          <PopoverContent align="start" className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={{ before: getStartOfToday() }}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium">
          <Clock className="size-4 text-primary" />
          ساعت مراجعه
        </label>

        <div className="grid grid-cols-2 gap-3">
          <Select
            value={selectedHour}
            onValueChange={(value) => handleHourChange(value ?? "")}
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder="ساعت">
                {selectedHour
                  ? formatPersianNumber(selectedHour, false)
                  : "ساعت"}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              {hours.map((hour) => (
                <SelectItem key={hour} value={hour}>
                  {formatPersianNumber(hour, false)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedMinute}
            onValueChange={(value) => handleMinuteChange(value ?? "")}
          >
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder="دقیقه">
                {selectedMinute
                  ? formatPersianNumber(selectedMinute, false)
                  : "دقیقه"}
              </SelectValue>
            </SelectTrigger>

            <SelectContent>
              {minutes.map((minute) => (
                <SelectItem key={minute} value={minute}>
                  {formatPersianNumber(minute, false)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
        <Clock className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        <p className="text-sm leading-6 text-muted-foreground">
          لطفاً زمان مراجعه را با دقت انتخاب کنید. ثبت نوبت به معنی تأیید قطعی
          آن نیست و وضعیت نوبت پس از ثبت در انتظار تأیید خواهد بود.
        </p>
      </div>
    </div>
  );
}
