import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // cleanup function runs every time the dependencies change
        return () => clearTimeout(handler);
    }, [value, delay]);

    return debouncedValue;
}
