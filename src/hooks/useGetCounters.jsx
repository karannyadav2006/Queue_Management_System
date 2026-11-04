import { useEffect, useState } from "react";
import axios from "axios";

const useGetCounters = () => {
  const [counters, setCounters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCounters = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/counters"
        );

        setCounters(data.counters);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getCounters();
  }, []);

  return { counters, loading };
};

export default useGetCounters;