import AttendanceFigure from './attendanceFigure.jsx';
import CheckInTerminal from './checkInTerminal.jsx';
import LeaderboardFigure from './leaderboardFigure.jsx';
import OccurrenceGrades from './occurrenceGrades.jsx';
import PatchedFile from './patchedFile.jsx';
import PaymentFlow from './paymentFlow.jsx';

// Working figures for projects that have no interface to screenshot. The key
// is the `figure` value of the project in src/lib/projects.json.
const figures = {
    attendance: AttendanceFigure,
    checkIn: CheckInTerminal,
    leaderboard: LeaderboardFigure,
    occurrenceGrades: OccurrenceGrades,
    patchedFile: PatchedFile,
    paymentFlow: PaymentFlow,
};

export default figures;
