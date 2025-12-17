import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";

function NotFound() {
  const navigate = useNavigate();

  const timer = useRef<number | null>(null);
  useEffect(() => {
    timer.current = setTimeout(() => {
      navigate('/');
    }, 2000);

    return () => {
      clearTimeout(timer.current as number);
    }
  }, []);

  return (
    <div>Not Found</div>
  )
}

export default NotFound;