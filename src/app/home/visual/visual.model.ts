import { CardModel } from "../../ui/card/card.model";

export const visualCards: CardModel[] = [
    {
        title: 'Player',
        options: [
            {
                optionType: 'Check',
                option: {
                    id: 'playerSharedVisual',
                    text: 'Shared Visual',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'playerEsp',
                    text: 'Show ESP',
                    checked: false
                }
            },
            {
                optionType: 'Range',
                option: {
                    id: 'playerEspDistance',
                    text: 'ESP Distance',
                    min: 0,
                    max: 3000
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'playerSnaplines',
                    text: 'Show Snaplines',
                    checked: false
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'playerOutline',
                    text: 'Show Outline',
                    checked: false
                }
            }
        ]
    },
    {
        title: 'Dropped Items',
        options: [
            {
                optionType: 'Range',
                option: {
                    id: 'droppedItemsDistance',
                    text: 'Distance',
                    min: 0,
                    max: 3000
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'droppedItemsShowName',
                    text: 'Show Items Name',
                    checked: false
                }
            }
        ]
    },
    {
        title: 'World',
        options: [
            
        ]
    },
    {
        title: 'Other',
        options: [
            {
                optionType: 'Range',
                option: {
                    id: 'otherFieldOfView',
                    text: 'Field Of View',
                    min: 0,
                    max: 300
                }
            },
            {
                optionType: 'Check',
                option: {
                    id: 'otherFovCircle',
                    text: 'FOV Circle',
                    checked: false
                }
            }
        ]
    }
]