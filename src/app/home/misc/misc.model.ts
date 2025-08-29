import { CardModel } from "../../ui/card/card.model";

export const miscCards: CardModel[] = [
    {
        title: 'Misc',
        options: [
            {
                optionType: 'Check',
                option: {
                    id: 'miscNoRecoil',
                    text: 'No Recoil',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'miscNoSpread',
                    text: 'No Spread',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'miscIstantRevive',
                    text: 'Istant revive',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'miscInfiniteAmmo',
                    text: 'Infinite Ammo',
                    checked: false
                }
            },
            {
                optionType: 'Hotkey',
                option: {
                    id: 'miscReviveButton',
                    text: 'Revive Button',
                    hotkey: 'Not set'
                }
            }
        ]
    }
]