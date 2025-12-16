import axios from "axios";
import { useEffect, useState } from "react";
import { useDebounce } from "./useDebounce";

const API_URL = 'https://restcountries.com/v3.1/name/'

function DebounceComponent() {
    const [query, setQuery] = useState("");
    const debouncedQuery = useDebounce(query, 2000);
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (!debouncedQuery) {
            setResults([]);
            return;
        }

        axios
            .get(`${API_URL}${debouncedQuery}`)
            .then((res) => setResults(res.data))
            .catch((err) => console.error(err));
    }, [debouncedQuery]);


    return (
        <div>
            <h1>USE DEBOUNCE</h1>
            <input
                placeholder="Buscar..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <ul>
                {results.map((item: any, i: number) => (
                    <li key={i}>{item.name.common}</li>
                ))}
            </ul>
        </div>
    )
}

export default DebounceComponent;