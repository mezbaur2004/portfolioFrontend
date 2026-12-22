// The attendance rules of the Zoom Attendance plugin, ported from its PHP
// (calculator::clip_and_merge and status::evaluate) with its default
// settings, so the figure gives the answers the plugin gives. Times are in
// minutes.
const PRESENT_PERCENT = 75;
const PARTIAL_PERCENT = 50;
const LATE_AFTER = 10;

// Keeps only the time inside the class and merges connections that overlap,
// so being on two devices at once counts once.
export const clipAndMerge = (sessions, start, end) => {
    const merged = [];

    sessions
        .map(({ from, to }) => ({ from: Math.max(from, start), to: Math.min(to, end) }))
        .filter(({ from, to }) => to > from)
        .sort((a, b) => a.from - b.from)
        .forEach((session) => {
            const last = merged[merged.length - 1];
            if (last && session.from <= last.to) last.to = Math.max(last.to, session.to);
            else merged.push({ ...session });
        });

    return merged;
};

export const attendance = (sessions, start, end) => {
    const counted = clipAndMerge(sessions, start, end);
    const minutes = counted.reduce((sum, { from, to }) => sum + to - from, 0);
    const percent = (minutes / (end - start)) * 100;
    const onTime = counted.length > 0 && counted[0].from <= start + LATE_AFTER;

    let status = 'Partial';
    if (!counted.length || percent < PARTIAL_PERCENT) status = 'Absent';
    else if (percent >= PRESENT_PERCENT && onTime) status = 'Present';

    return { counted, minutes, percent, status };
};
