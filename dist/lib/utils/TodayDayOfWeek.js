"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTodayDayOfWeek = getTodayDayOfWeek;
function getTodayDayOfWeek() {
    const today = new Date();
    const jsDay = today.getDay();
    return jsDay === 0 ? 7 : jsDay;
}
//# sourceMappingURL=TodayDayOfWeek.js.map