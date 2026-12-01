import { useCallback, useEffect, useRef, useState } from "react";
import { luckyError } from "./luckyAdminData";

export default function useLuckyList(fetchItems, fallback) {
  const latestRequest = useRef(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    const request = ++latestRequest.current;
    setLoading(true);
    setError("");

    try {
      const rows = await fetchItems();
      if (request === latestRequest.current) setItems(rows);
    } catch (err) {
      if (request === latestRequest.current) setError(luckyError(err, fallback));
    } finally {
      if (request === latestRequest.current) setLoading(false);
    }
  }, [fetchItems, fallback]);

  useEffect(() => {
    reload();
    return () => { latestRequest.current += 1; };
  }, [reload]);

  return { items, loading, error, reload };
}
