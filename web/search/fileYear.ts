export const EARLIEST_FILE_YEAR = 1900;

const STANDALONE_FOUR_DIGITS = /(?<![\p{L}\p{N}])\d{4}(?![\p{L}\p{N}])/gu;

export function yearFromFileName(name: string, latestYear = new Date().getFullYear()): number | undefined {
    let year: number | undefined;
    for (const match of name.matchAll(STANDALONE_FOUR_DIGITS)) {
        const value = Number(match[0]);
        if (value < EARLIEST_FILE_YEAR || value > latestYear) continue;
        year = value;
    }
    return year;
}

export function usableYearBound(value: number | undefined): number | undefined {
    if (value === undefined || value < EARLIEST_FILE_YEAR) return undefined;
    return value;
}
