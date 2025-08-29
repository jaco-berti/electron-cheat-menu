import { CardModel } from "../../ui/card/card.model";

export const aimbotCards: CardModel[] = [
    {
        title: 'Aimbot',
        options: [
            {
                optionType: 'Hotkey',
                option: {
                    id: 'aimbotHotkey',
                    text: 'Aimbot Hotkey',
                    hotkey: 'Not set'
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'targetPeds',
                    text: 'Target Peds',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'visibleCheck',
                    text: 'Visible Check',
                    checked: false
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'aimbotFieldOfView',
                    text: 'Field Of View',
                    min: 0,
                    max: 300
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'aimbotSmooth',
                    text: 'Smooth',
                    min: 0,
                    max: 100
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'aimbotCurve',
                    text: 'Curve',
                    min: 0,
                    max: 100
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'aimbotDistance',
                    text: 'Distance',
                    min: 0,
                    max: 500
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'aimbotCircle',
                    text: 'Circle',
                    checked: false
                }
            }
        ]
    },
    {
        title: 'Silent Aim',
        options: [
            {
                optionType: 'Hotkey',
                option: {
                    id: 'silentAimHotkey',
                    text: 'Silent Aim Hotkey',
                    hotkey: 'Not set'
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'silentAimFieldOfView',
                    text: 'Field Of View',
                    min: 0,
                    max: 300
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'showSilentAimFov',
                    text: 'Show FOV',
                    checked: false
                }
            }
        ]
    },
    {
        title: 'Triggerbot',
        options: [
            {
                optionType: 'Hotkey',
                option: {
                    id: 'triggerBotHotkey',
                    text: 'Triggerbot Key',
                    hotkey: 'Not set'
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'triggerBotUseHotkey',
                    text: 'Use Hotkey',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'triggerTargetPlayers',
                    text: 'Target Players',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'triggerTargetPeds',
                    text: 'Target Peds',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'triggerTargetDead',
                    text: 'Target Dead',
                    checked: false
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'triggerDelay',
                    text: 'Delay (ms)',
                    min: 0,
                    max: 1000
                }
            }
        ]
    },
    {
        title: 'Magic Bullet',
        options: [
            {
                optionType: 'Hotkey',
                option: {
                    id: 'magicBulletHotkey',
                    text: 'Magic Bullet key',
                    hotkey: 'Not set'
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'magicBullerFieldOfView',
                    text: 'Field Of View',
                    min: 0,
                    max: 300
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'magicBullerFovCircle',
                    text: 'FOV Circle',
                    checked: false
                }
            }
        ]
    }
]