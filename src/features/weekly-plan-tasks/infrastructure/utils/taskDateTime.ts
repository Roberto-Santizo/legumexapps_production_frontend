const zonedPartsFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Guatemala',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
});

type ZonedParts = Record<'year' | 'month' | 'day' | 'hour' | 'minute' | 'second', number>;

const pad = (value: number) => String(value).padStart(2, '0');

function getZonedParts(date: Date): ZonedParts {
    const parts = Object.fromEntries(zonedPartsFormatter.formatToParts(date).map(part => [part.type, part.value]));

    return {
        year: Number(parts.year),
        month: Number(parts.month),
        day: Number(parts.day),
        hour: Number(parts.hour),
        minute: Number(parts.minute),
        second: Number(parts.second)
    };
}

export function utcToLocalDateTimeInput(value: string | null): string | null {
    if (!value) return null;

    const date = new Date(`${value.replace(' ', 'T')}Z`);

    if (Number.isNaN(date.getTime())) return value;

    const { year, month, day, hour, minute } = getZonedParts(date);

    return `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}`;
}

export function localDateTimeInputToUtc(value: string | null): string | null {
    if (!value) return null;

    const [datePart, timePart = '00:00'] = value.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour, minute] = timePart.split(':').map(Number);
    const wallClockAsUtc = Date.UTC(year, month - 1, day, hour, minute);

    if (Number.isNaN(wallClockAsUtc)) return value;

    const zoned = getZonedParts(new Date(wallClockAsUtc));
    const zonedAsUtc = Date.UTC(zoned.year, zoned.month - 1, zoned.day, zoned.hour, zoned.minute, zoned.second);
    const utc = new Date(wallClockAsUtc - (zonedAsUtc - wallClockAsUtc));

    return `${utc.getUTCFullYear()}-${pad(utc.getUTCMonth() + 1)}-${pad(utc.getUTCDate())} ${pad(utc.getUTCHours())}:${pad(utc.getUTCMinutes())}:00`;
}
