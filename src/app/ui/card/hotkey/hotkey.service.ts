import { Injectable } from "@angular/core";
import { HotKeyModel } from "./hotkey.model";

@Injectable({
    providedIn: 'root'
})
export class HotKeyService {
    private hotkeys: HotKeyModel[] = [];

    setHotkey(id: string, hotkey: string) { this.hotkeys.find(key => key.id === id)!.hotkey = hotkey; }
}