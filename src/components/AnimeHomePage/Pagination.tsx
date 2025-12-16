import {useMediaQuery} from "usehooks-ts";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (newPage: number) => void;
}

function Pagination({currentPage, totalPages, onPageChange}: PaginationProps) {

    const isSmallScreen = useMediaQuery("(max-width: 40rem)");

    // Helper: build a compact list of page items (numbers or 'ellipsis')
    const getPageItems = (): (number | 'ellipsis')[] => {
        // If small number of pages, just list them all
        if (totalPages <= 7) {
            return Array.from({length: totalPages}, (_, i) => i + 1);
        }

        const pages = new Set<number>(); // by using set, we get automatic deduplication! :D
        pages.add(1);
        pages.add(totalPages);

        // Add current page and two neighbors on each side (one if small screen)
        const neighbourCount = isSmallScreen ? 1 : 2;

        for (let i = currentPage - neighbourCount; i <= currentPage + neighbourCount; i++) {
            if (i >= 1 && i <= totalPages) pages.add(i);
        }

        const sorted = Array.from(pages).sort((a, b) => a - b);
        const result: (number | 'ellipsis')[] = [];
        let prev = 0;

        for (const p of sorted) {
            if (prev && p - prev > 1) { // prevents first loop run, checks for gaps between numbers
                // If gap of exactly one, include that page (e.g. 1 2 3 instead of 1 ... 3); otherwise insert ellipsis
                if (p - prev === 2) {
                    result.push(prev + 1);
                } else {
                    result.push('ellipsis');
                }
            }
            result.push(p);
            prev = p;
        }

        return result;
    };

    const clampAndChange = (page: number) => {
        const clamped = Math.max(1, Math.min(totalPages, Math.floor(page)));
        if (clamped !== currentPage) onPageChange(clamped);
    };

    const pageItems = getPageItems();

    const prevNextStyle = `px-3 py-1 rounded hover:shadow text-primary-muted-bright bg-primary-muted-dark-translucent
    max-md:px-2 max-md:py-0.5`;

    return (
        // Container
        <nav aria-label="Pagination" className="flex flex-wrap items-center space-x-2 max-md:text-sm max-sm:text-xs">

            <button
                type="button"
                onClick={() => clampAndChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Go to previous page"
                className={`${prevNextStyle} ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary-muted-medium-translucent'}`}
            >
                <span>{"< "}</span>
                <span className={`max-md:hidden`}>Prev</span>

            </button>

            {/* Page number buttons / ellipses */}
            <div className={`flex items-center text-primary-base-standard gap-x-2
            max-md:gap-x-1 max-sm:gap-x-0`}>
                {pageItems.map((item, idx) =>
                    item === 'ellipsis' ? (
                        <span key={`ell-${idx}`} className="px-2 max-md:px-0">…</span>
                    ) : (
                        <button
                            key={`p-${item}`}
                            type="button"
                            onClick={() => clampAndChange(item)}
                            aria-current={item === currentPage ? 'page' : undefined}
                            aria-label={item === currentPage ? `Current page, ${item}` : `Go to page ${item}`}
                            className={`px-3 py-1 rounded  
                            ${item === currentPage ?
                                'bg-secondary-base-medium text-white font-medium'
                                : 'bg-primary-muted-dark max-md:bg-transparent'}
                            max-md:px-1.5 max-md:py-0.5`}
                        >
                            {item}
                        </button>
                    )
                )}
            </div>

            <button
                type="button"
                onClick={() => clampAndChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Go to next page"
                className={`${prevNextStyle} ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary-muted-medium'}`}
            >
                <span className={`max-md:hidden`}>Next</span>
                <span>{" >"}</span>
            </button>

        </nav>
    );
}

export default Pagination;