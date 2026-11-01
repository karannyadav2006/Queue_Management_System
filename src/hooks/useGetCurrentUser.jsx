import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";

import { setUser } from "../Redux/userSlice";

const useGetCurrentUser = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/auth/current",
          {
            withCredentials: true,
          }
        );

        dispatch(setUser(data.user));
      } catch (error) {
        dispatch(setUser(null));
      } finally {
        setLoading(false);
      }
    };

    getCurrentUser();
  }, [dispatch]);

  return { loading };
};

export default useGetCurrentUser;