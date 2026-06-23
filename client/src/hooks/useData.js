/**
 * Custom Hooks
 * Encapsulate data fetching + loading/error state so page components stay clean.
 * Each hook follows the same pattern: fetch on mount, expose reload capability.
 */

import { useState, useEffect, useCallback } from "react";

/**
 * useFetch
 * Generic hook for loading data from any async function.
 * Handles loading state, error state, and manual refetch.
 *
 * @param {Function} fetchFn - Async function that returns { data: { data: [...] } }
 * @param {Object} params - Query parameters passed to the fetch function
 * @param {boolean} immediate - Whether to fetch immediately on mount (default: true)
 */
export const useFetch = (fetchFn, params = {}, immediate = true) => {
  const [data, setData] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (overrideParams = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const mergedParams = { ...params, ...overrideParams };
      const response = await fetchFn(mergedParams);
      setData(response.data.data);
      if (response.data.pagination) {
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError(err.response?.data?.message || "حدث خطأ أثناء تحميل البيانات");
    } finally {
      setIsLoading(false);
    }
  }, []); // eslint-disable-line

  useEffect(() => {
    if (immediate) fetchData();
  }, []); // eslint-disable-line

  return { data, pagination, isLoading, error, reload: fetchData };
};

/**
 * useToast
 * Simple notification state manager.
 * Components call showToast({ message, type }) to trigger a notification.
 */
export const useToast = () => {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  }, []);

  return { toast, showToast };
};

/**
 * useDebounce
 * Delays applying a value change until the user stops typing.
 * Used with search inputs to avoid firing an API call on every keystroke.
 *
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default: 400)
 */
export const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
