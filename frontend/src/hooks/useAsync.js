import { useCallback, useState } from "react";

export function useAsync(initialValue = null) {
  const [data, setData] = useState(initialValue);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = useCallback(async (promiseFactory) => {
    try {
      setLoading(true);
      setError(null);
      const result = await promiseFactory();
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    setData,
    error,
    setError,
    loading,
    run
  };
}