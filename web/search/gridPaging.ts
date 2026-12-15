import { CellRect, ROW_Y_TOLERANCE } from "./gridShared";

const EDGE_TOLERANCE_PX = 1;

export interface GridRow {
    top: number;
    bottom: number;
    cells: CellRect[];
}

export function uniformRows(count: number, cols: number, cellH: number, gap: number): GridRow[] {
    const rows: GridRow[] = [];
    const rowCount = Math.ceil(count / cols);
    for (let i = 0; i < rowCount; i++) {
        const top = i * (cellH + gap);
        rows.push({ top, bottom: top + cellH, cells: [] });
    }
    return rows;
}

export function readGridRows(container: HTMLElement): GridRow[] {
    const offset = container.scrollTop - container.getBoundingClientRect().top;
    const cells: CellRect[] = [];
    for (const el of Array.from(container.querySelectorAll("[data-cell-key]"))) {
        if (el.parentElement?.closest("[data-cell-key]")) continue;
        cells.push({ key: el.getAttribute("data-cell-key") ?? "", rect: el.getBoundingClientRect() });
    }
    cells.sort((a, b) => a.rect.top - b.rect.top);
    const rows: GridRow[] = [];
    for (const cell of cells) {
        const top = cell.rect.top + offset;
        const bottom = cell.rect.bottom + offset;
        const row = rows[rows.length - 1];
        if (row && top - row.top <= ROW_Y_TOLERANCE) {
            row.bottom = Math.max(row.bottom, bottom);
            row.cells.push(cell);
            continue;
        }
        rows.push({ top, bottom, cells: [cell] });
    }
    return rows;
}

export function firstFullRow(rows: GridRow[], scrollTop: number): number {
    return rows.findIndex(r => r.top >= scrollTop - EDGE_TOLERANCE_PX);
}

export function pageTargetRow(rows: GridRow[], scrollTop: number, viewHeight: number, down: boolean): number | undefined {
    if (down) {
        const nextRow = rows.findIndex(r => r.top > scrollTop + EDGE_TOLERANCE_PX);
        if (nextRow < 0) return undefined;
        let target = nextRow;
        for (let i = nextRow; i < rows.length; i++) {
            if (rows[i].bottom <= scrollTop + viewHeight + EDGE_TOLERANCE_PX) target = i;
        }
        return target;
    }
    let previousRow = -1;
    for (let i = 0; i < rows.length; i++) {
        if (rows[i].top < scrollTop - EDGE_TOLERANCE_PX) previousRow = i;
    }
    if (previousRow < 0) return undefined;
    const topRow = firstFullRow(rows, scrollTop);
    if (topRow < 0) return previousRow;
    const target = firstFullRow(rows, rows[topRow].bottom - viewHeight);
    if (target < 0) return previousRow;
    return Math.min(target, previousRow);
}
