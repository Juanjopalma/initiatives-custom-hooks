import { useEffect, useState } from "react";

export const useDebounce = (value: string | number, delay: number = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay)

        // Clear the timeout if the value changes before it finishes
        return () => {
            clearTimeout(handler)
        };
    }, [value, delay])

    return debouncedValue;
}