import { useEffect, useState } from "react";
import axios from "axios";

const useGetMyQueue = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  const getMyQueue = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/tokens/my-queue",
        {
          withCredentials: true,
        }
      );

      setTokens(data.tokens);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyQueue();
  }, []);

  return { tokens, loading, getMyQueue };
};

export default useGetMyQueue;