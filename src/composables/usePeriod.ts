import type { PeriodMode } from '../types';

// 期間（YYYY-MM-DD）
export interface Period {
    startDate: string;
    endDate: string;
}

// ローカル時間で YYYY-MM-DD 形式にフォーマットする
export const formatDate = (date: Date): string => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// 今日を含む期間を求める
export const getCurrentPeriod = (mode: PeriodMode, creditStartDay: number, today: Date = new Date()): Period => {
    const year = today.getFullYear();
    const month = today.getMonth();

    if (mode === 'month') {
        return {
            startDate: formatDate(new Date(year, month, 1)),
            endDate: formatDate(new Date(year, month + 1, 0)),
        };
    }

    // 開始日前なら前月の開始日から始まる期間
    const startMonth = today.getDate() >= creditStartDay ? month : month - 1;
    return {
        startDate: formatDate(new Date(year, startMonth, creditStartDay)),
        endDate: formatDate(new Date(year, startMonth + 1, creditStartDay - 1)),
    };
};

// 切り替えボタンに表示するラベル
export const getPeriodLabel = (mode: PeriodMode, creditStartDay: number): string => {
    return mode === 'month' ? '月初〜月末' : `${creditStartDay}日〜${creditStartDay - 1}日`;
};
