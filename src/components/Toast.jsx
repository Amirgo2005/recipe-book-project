import { memo, useEffect, useState } from "react";

const Toast = memo(function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 350);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onDone]);

  if (!visible) return null;

  return (
    <div className="toast">
      <span>✓</span>
      {message}
    </div>
  );
});

export default Toast;