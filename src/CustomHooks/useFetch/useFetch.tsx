import axios from 'axios';
import { useEffect, useState } from 'react';

export const useFetch = (url: string) => {
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = (url: string) => {
    setIsLoading(true);
    setError(null);
    
    axios
        .get(url)
        .then((res) => setResponse(res.data))
        .catch((err) => setError(err))
        .finally(() => setIsLoading(false))
  }

  useEffect(() => {
      fetchData(url);
  }, [url]);

  return { response, isLoading, error };
};
