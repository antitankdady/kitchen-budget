export const CATEGORIES = {
    general: '全般',
    meat: '肉',
    fish: '魚',
    vegetable: '野菜',
    eatingout: '外食',
} as const;

export type Category = keyof typeof CATEGORIES;

// クレジット期間の開始日（選択可能な範囲と初期値）
export const CREDIT_START_DAY_MIN = 2;
export const CREDIT_START_DAY_MAX = 28;
export const DEFAULT_CREDIT_START_DAY = 16;
