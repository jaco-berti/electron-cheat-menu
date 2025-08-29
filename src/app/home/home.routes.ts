import { Routes } from "@angular/router";
import { AimbotComponent } from "./aimbot/aimbot.component";
import { VisualComponent } from "./visual/visual.component";
import { MiscComponent } from "./misc/misc.component";
import { SettingsComponent } from "./settings/settings.component";

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'aimbot',
        pathMatch: 'full'
    },
    {
        path: 'aimbot',
        component: AimbotComponent
    },
    {
        path: 'visual',
        component: VisualComponent
    },
    {
        path: 'misc',
        component: MiscComponent
    },
    {
        path: 'settings',
        component: SettingsComponent
    }
]