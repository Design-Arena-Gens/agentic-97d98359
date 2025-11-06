"use client";
import './globals.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import OldMan from './components/OldMan';
import Wife from './components/Wife';
import { Beach, Mountains, City } from './components/Backdrops';

function SceneContainer({ active, children }) {
  return (
    <div className={`scene ${active ? 'active' : ''}`}>{children}</div>
  );
}

function Caption({ text }) {
  if (!text) return null;
  return <div className="caption">{text}</div>;
}

export default function Page() {
  const timeline = useMemo(
    () => [
      {
        id: 'intro',
        duration: 4000,
        render: (
          <>
            <OldMan mood="speaking" />
            <div className="speech">?Going with wife on vacation? is just a change of location.?</div>
            <div className="badge">Porch</div>
          </>
        ),
      },
      {
        id: 'beach',
        duration: 2600,
        render: (
          <>
            <Beach />
            <Wife tone="bossy" />
            <Caption text="Did you pack the sunscreen? And the hat? And the backups?" />
            <div className="badge">Beach</div>
          </>
        ),
      },
      {
        id: 'mountains',
        duration: 2600,
        render: (
          <>
            <Mountains />
            <Wife tone="bossy" />
            <Caption text="We?re late! We have a schedule. Pick up the pace!" />
            <div className="badge">Mountains</div>
          </>
        ),
      },
      {
        id: 'city',
        duration: 2600,
        render: (
          <>
            <City />
            <Wife tone="bossy" />
            <Caption text="You booked the museum, right? And the tour? And dinner?" />
            <div className="badge">City</div>
          </>
        ),
      },
      {
        id: 'outro',
        duration: 3500,
        render: (
          <>
            <OldMan mood="wise" />
            <div className="speech">?Home sweet home.?</div>
            <div className="badge">Porch</div>
          </>
        ),
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) return;
    const { duration } = timeline[index];
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % timeline.length);
    }, duration);
    return () => clearTimeout(timerRef.current);
  }, [index, isPlaying, timeline]);

  const handleRestart = () => {
    clearTimeout(timerRef.current);
    setIndex(0);
    setIsPlaying(true);
  };

  return (
    <main className="page">
      <div className="frame">
        <div className="controls">
          <button onClick={() => setIsPlaying((p) => !p)}>{isPlaying ? 'Pause' : 'Play'}</button>
          <button onClick={handleRestart}>Restart</button>
        </div>
        {timeline.map((s, i) => (
          <SceneContainer key={s.id} active={i === index}>
            {s.render}
          </SceneContainer>
        ))}
      </div>
    </main>
  );
}
