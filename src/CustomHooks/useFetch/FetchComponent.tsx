import { useEffect, useState } from "react";
import axios from 'axios'

const COUNTRIES_URL = 'https://restcountries.com/v3.1/all?fields=name'

function FetchComponent () {
    const [response, setResponse] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        setIsLoading(true);
        setError(null);

        axios
            .get(COUNTRIES_URL)
            .then((res) => setResponse(res.data))
            .catch((err) => setError(err))
            .finally(() => setIsLoading(false))
    }, [])

    if (isLoading) return <div>loading ...</div>
    if (error) return <div>{error}</div>

    return (
        <div>
            {response?.map((item: any) => (
                <div key={item?.name?.common}>
                {item?.name?.common}
                </div>
            ))}
        </div>
    )
}

export default FetchComponent