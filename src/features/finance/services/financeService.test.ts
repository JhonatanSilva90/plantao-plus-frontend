import { describe, expect, it } from "vitest";

import { getFinanceShifts } from "./financeService";

import type { Shift } from "../../../types/shift";

describe("getFinanceShifts", () => {
  const shifts: Shift[] = [
    {
      id: "1",
      hospitalId: "1",
      startAt: "2026-12-10T19:00:00",
      endAt: "2026-12-11T07:00:00",
      amount: 1500,
      status: "COMPLETED",
      createdAt: "2026-12-01",
      updatedAt: "2026-12-01",
    },
    {
      id: "2",
      hospitalId: "1",
      startAt: "2026-12-12T19:00:00",
      endAt: "2026-12-13T07:00:00",
      amount: 1200,
      status: "SCHEDULED",
      createdAt: "2026-12-01",
      updatedAt: "2026-12-01",
    },
    {
      id: "3",
      hospitalId: "1",
      startAt: "2026-12-14T19:00:00",
      endAt: "2026-12-15T07:00:00",
      amount: 1500,
      status: "TRANSFERRED",
      createdAt: "2026-12-01",
      updatedAt: "2026-12-01",
    },
    {
      id: "4",
      hospitalId: "1",
      startAt: "2027-01-10T19:00:00",
      endAt: "2027-01-11T07:00:00",
      amount: 1800,
      status: "COMPLETED",
      createdAt: "2027-01-01",
      updatedAt: "2027-01-01",
    },
  ];

  it("deve separar plantões realizados e agendados", () => {
    const result = getFinanceShifts(shifts, "2026-12");

    expect(result.completed.map((shift) => shift.id)).toEqual(["1"]);
    expect(result.scheduled.map((shift) => shift.id)).toEqual(["2"]);
  });

  it("não deve incluir plantões transferidos", () => {
    const result = getFinanceShifts(shifts, "2026-12");

    const allFinanceShifts = [...result.completed, ...result.scheduled];

    expect(
      allFinanceShifts.some((shift) => shift.status === "TRANSFERRED"),
    ).toBe(false);
  });

  it("deve considerar somente plantões do mês selecionado", () => {
    const result = getFinanceShifts(shifts, "2026-12");

    const allFinanceShifts = [...result.completed, ...result.scheduled];

    expect(
      allFinanceShifts.every((shift) => shift.startAt.startsWith("2026-12")),
    ).toBe(true);
  });

  it("deve retornar listas vazias quando não houver plantões no mês", () => {
    const result = getFinanceShifts(shifts, "2027-02");

    expect(result.completed).toHaveLength(0);
    expect(result.scheduled).toHaveLength(0);
  });

  it("deve retornar listas vazias quando não houver plantões", () => {
    const result = getFinanceShifts([], "2026-12");

    expect(result.completed).toHaveLength(0);
    expect(result.scheduled).toHaveLength(0);
  });
});
