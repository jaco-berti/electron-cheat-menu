import { CheckModel } from "./check/check.model";
import { HotKeyModel } from "./hotkey/hotkey.model";
import { RangeModel } from "./range/range.model";

export interface CardModel {
    title: string,
    options: CardOption[]
}

export type CardOptionTypes = RangeModel | CheckModel | HotKeyModel;

export interface CardOption {
    optionType: 'Check' | 'Range' | 'Hotkey',
    option: CardOptionTypes
}