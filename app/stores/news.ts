import type { ViewMode } from "#shared/type/types.ts";

interface NewsState {
    viewMode: ViewMode;
    init: boolean;
}
export const useNewsStore = defineStore('news-store', {
    state: (): NewsState => ({
        viewMode: 'grid',
        init: false
    }),

    actions: {
        setViewMode(mode: ViewMode) : void {
            this.viewMode = mode;

            if (import.meta.client) {
                localStorage.setItem('viewMode', mode);
            }
        },

        initialize() {
            if( !import.meta.client) return;

            const localView = localStorage.getItem('viewMode');
            if (localView === 'grid' || localView === 'list') {
                this.viewMode = localView
                this.init = true;
            }
        }
    }
})