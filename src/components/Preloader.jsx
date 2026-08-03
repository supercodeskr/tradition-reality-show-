import { useEffect, useState } from 'react';

const Preloader = () => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDone(true);
    }, 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="pre" className={done ? 'done' : ''}>
      <div className="mark">
        <svg viewBox="0 0 78 78">
          <line className="thr" x1="20" y1="8" x2="20" y2="70"/>
          <line className="thr" x1="39" y1="8" x2="39" y2="70"/>
          <line className="thr" x1="58" y1="8" x2="58" y2="70"/>
          <line className="thr v" x1="8" y1="26" x2="70" y2="26"/>
          <line className="thr v" x1="8" y1="45" x2="70" y2="45"/>
          <line className="thr v" x1="8" y1="64" x2="70" y2="64"/>
        </svg>
      </div>
      <div className="pn">TRADITION</div>
      <div className="pt">Heritage woven into enterprise</div>
    </div>
  );
};

export default Preloader;
