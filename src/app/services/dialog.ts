import { Service, signal } from '@angular/core';

@Service()
export class DialogService {
    isCreateOpen = signal(false);

    /**
   * Opens the create survey dialog.
   */
    openCreate(): void {
        this.isCreateOpen.set(true);
    }

    /**
     * Closes the create survey dialog.
     */
    closeCreate(): void {
        this.isCreateOpen.set(false);
    }
}
