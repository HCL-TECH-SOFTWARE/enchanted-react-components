/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "../../axe";
import { TablePagination } from "../../../components/TablePagination";

describe("TablePagination", () => {
  it("renders a navigation landmark", () => {
    render(<TablePagination aria-label="Table pagination" />);
    const nav = screen.getByRole("navigation", { name: "Table pagination" });
    expect(nav).toHaveAttribute("part", "root");
    expect(nav).toHaveClass("tablePaginationRoot");
  });

  it("renders the texts that are given", () => {
    render(
      <TablePagination
        aria-label="Table pagination"
        selectionCount="2 rows selected"
        rangeLabel="1–10 of 21"
        totalPages={3}
      />
    );
    expect(screen.getByText("2 rows selected")).toBeInTheDocument();
    expect(screen.getByText("1–10 of 21")).toBeInTheDocument();
    expect(screen.getByText("of 3")).toBeInTheDocument();
  });

  it("derives the page count from totalPages, with a translatable word", () => {
    const { rerender } = render(
      <TablePagination aria-label="Table pagination" totalPages={3} />
    );
    expect(screen.getByText("of 3")).toBeInTheDocument();
    rerender(
      <TablePagination
        aria-label="Table pagination"
        totalPages={7}
        pageCountLabel="von"
      />
    );
    expect(screen.getByText("von 7")).toBeInTheDocument();
    rerender(<TablePagination aria-label="Table pagination" />);
    expect(screen.queryByText(/\d/)).toBeNull();
  });

  it("renders no text elements when none are given", () => {
    const { container } = render(
      <TablePagination aria-label="Table pagination" />
    );
    expect(
      container.querySelector(
        ".tablePaginationSelection, .tablePaginationRange, .tablePaginationPageCount"
      )
    ).toBeNull();
  });

  it("renders the controls in reading order", () => {
    render(
      <TablePagination
        aria-label="Table pagination"
        selectionCount="2 rows selected"
        rowsPerPageLabel="Rows"
        rowsPerPageOptions={[{ value: "10", label: "10" }]}
        rangeLabel="1–10 of 21"
        defaultPage={2}
        totalPages={3}
        showFirstLastButtons
        showPageInput
        pageInputLabel="Page"
      />
    );
    const nav = screen.getByRole("navigation");
    const text = nav.textContent ?? "";
    const textOrder = ["2 rows selected", "Rows", "1–10 of 21", "of 3"].map(
      (part) => text.indexOf(part)
    );
    expect(textOrder.every((position) => position >= 0)).toBe(true);
    expect([...textOrder].sort((a, b) => a - b)).toEqual(textOrder);
    const controls = ["combobox", "button"].flatMap((role) =>
      screen.getAllByRole(role)
    );
    const names = controls
      .sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
      )
      .map((control) => control.getAttribute("aria-label"))
      // The page combobox has its own caret button, which is not a pagination control.
      .filter((name) => name !== "Open options");
    expect(names).toEqual([
      "Rows",
      "First page",
      "Previous page",
      "Page",
      "Next page",
      "Last page",
    ]);
  });

  it("shows the first, last and page controls only when asked for", () => {
    render(<TablePagination aria-label="Table pagination" totalPages={3} />);
    expect(
      screen.getByRole("button", { name: "Previous page" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next page" })
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "First page" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Last page" })).toBeNull();
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  it("pages with the buttons and disables them at the ends", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <TablePagination
        aria-label="Table pagination"
        totalPages={3}
        showFirstLastButtons
        onPageChange={onPageChange}
      />
    );
    expect(screen.getByRole("button", { name: "First page" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Previous page" })
    ).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    await user.click(screen.getByRole("button", { name: "Last page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Last page" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "First page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);
  });

  it("follows a controlled page and leaves it to the consumer to change", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <TablePagination
        aria-label="Table pagination"
        page={2}
        totalPages={3}
        showPageInput
        pageInputLabel="Page"
        onPageChange={onPageChange}
      />
    );
    expect(screen.getByRole("combobox", { name: "Page" })).toHaveValue("2");
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
    expect(screen.getByRole("combobox", { name: "Page" })).toHaveValue("2");
  });

  it("jumps to a page chosen from the list or typed, and ignores a page that does not exist", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <TablePagination
        aria-label="Table pagination"
        totalPages={5}
        showPageInput
        pageInputLabel="Page"
        onPageChange={onPageChange}
      />
    );
    const input = screen.getByRole("combobox", { name: "Page" });
    await user.click(input);
    await user.click(await screen.findByRole("option", { name: "4" }));
    expect(onPageChange).toHaveBeenLastCalledWith(4);
    expect(input).toHaveValue("4");
    await user.clear(input);
    await user.type(input, "99");
    expect(screen.queryByRole("option")).toBeNull();
    await user.tab();
    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(input).toHaveValue("4");
  });

  it("forwards ref, className and other nav props", () => {
    const ref = createRef<HTMLElement>();
    render(
      <TablePagination
        ref={ref}
        className="custom"
        aria-label="Table pagination"
        id="pager"
      />
    );
    expect(ref.current).toHaveClass("tablePaginationRoot", "custom");
    expect(ref.current).toHaveAttribute("id", "pager");
  });

  it("renders the rows-per-page select only when options are given", () => {
    const { rerender } = render(
      <TablePagination
        aria-label="Table pagination"
        rowsPerPageLabel="Rows per page"
      />
    );
    expect(screen.queryByRole("combobox")).toBeNull();
    rerender(
      <TablePagination
        aria-label="Table pagination"
        rowsPerPageLabel="Rows per page"
        rowsPerPageOptions={[
          { value: "10", label: "10" },
          { value: "25", label: "25" },
        ]}
        defaultRowsPerPageValue="10"
      />
    );
    expect(
      screen.getByRole("combobox", { name: "Rows per page" })
    ).toHaveTextContent("10");
  });

  it("reports the chosen rows-per-page option", async () => {
    const user = userEvent.setup();
    const onRowsPerPageChange = vi.fn();
    render(
      <TablePagination
        aria-label="Table pagination"
        rowsPerPageLabel="Rows per page"
        rowsPerPageOptions={[
          { value: "10", label: "10" },
          { value: "25", label: "25" },
        ]}
        defaultRowsPerPageValue="10"
        onRowsPerPageChange={onRowsPerPageChange}
      />
    );
    await user.click(screen.getByRole("combobox", { name: "Rows per page" }));
    await user.click(await screen.findByRole("option", { name: "25" }));
    expect(onRowsPerPageChange).toHaveBeenCalledWith("25");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <TablePagination
        aria-label="Table pagination"
        rangeLabel="1–10 of 21"
        totalPages={3}
        showFirstLastButtons
        showPageInput
        pageInputLabel="Page"
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
