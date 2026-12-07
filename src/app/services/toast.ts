import { Service, signal } from '@angular/core';

@Service()
export class ToastService {
    message = signal<string | null>(null);

    /**
     * Shows a toast message and hides it again after a few seconds.
     * @param {string} text - The message to display.
     */
    show(text: string): void {
        console.log('toast:', text);
        this.message.set(text);
        setTimeout(() => this.message.set(null), 3000);
    }

    /**
    * Hides the toast message.
    */
    hide(): void {
        this.message.set(null);
    }
}
