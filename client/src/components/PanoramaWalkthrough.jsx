// Replace imageUrl values in MongoDB with your own panorama photos per property

import React, { useEffect, useRef, useState, useCallback } from 'react';
import './PanoramaWalkthrough.css';

const ROOM_WIDTH_VW = 120;
const OVERLAP_VW = 8;
const NET_ROOM_VW = ROOM_WIDTH_VW - OVERLAP_VW; // 112vw net advance per room

const PanoramaWalkthrough = ({ rooms }) => {
  const panoRef = useRef(null);
  const rafRef = useRef(null);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const panXRef = useRef(0);
  const containerRef = useRef(null);

  const [currentZone, setCurrentZone] = useState(0);
  const [displayedZone, setDisplayedZone] = useState(0);
  const [labelVisible, setLabelVisible] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);

  // Show hint after 3s
  useEffect(() => {
    if (!rooms || rooms.length === 0) return;
    const t = setTimeout(() => setShowHint(true), 3000);
    return () => clearTimeout(t);
  }, [rooms]);

  const dismissHint = useCallback(() => {
    setShowHint(false);
    setHintDismissed(true);
  }, []);

  const getMaxPan = useCallback(() => {
    if (!rooms || rooms.length === 0) return 0;
    const vw = window.innerWidth;
    const totalWidth = (ROOM_WIDTH_VW * vw) / 100 + (rooms.length - 1) * ((-OVERLAP_VW * vw) / 100);
    return -(totalWidth - vw);
  }, [rooms]);

  const applyPan = useCallback((newPanX) => {
    const maxPan = getMaxPan();
    const clamped = Math.max(maxPan, Math.min(0, newPanX));
    panXRef.current = clamped;
    if (panoRef.current) {
      panoRef.current.style.transform = `translateX(${clamped}px)`;
    }
    // Zone detection
    if (rooms && rooms.length > 0) {
      const vw = window.innerWidth;
      const netRoomPx = (NET_ROOM_VW * vw) / 100;
      const zone = Math.min(
        rooms.length - 1,
        Math.max(0, Math.floor((-clamped + vw / 2) / netRoomPx))
      );
      setCurrentZone(zone);
    }
  }, [getMaxPan, rooms]);

  // Zone change → animate label
  useEffect(() => {
    if (currentZone === displayedZone) return;
    setLabelVisible(false);
    const t = setTimeout(() => {
      setDisplayedZone(currentZone);
      setLabelVisible(true);
    }, 180);
    return () => clearTimeout(t);
  }, [currentZone, displayedZone]);

  // Inertia loop
  const inertiaLoop = useCallback(() => {
    if (isDraggingRef.current) return;
    velocityRef.current *= 0.93;
    if (Math.abs(velocityRef.current) > 0.3) {
      applyPan(panXRef.current + velocityRef.current);
      rafRef.current = requestAnimationFrame(inertiaLoop);
    }
  }, [applyPan]);

  // Mouse handlers
  const onMouseDown = useCallback((e) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!hintDismissed) dismissHint();
  }, [hintDismissed, dismissHint]);

  const onMouseMove = useCallback((e) => {
    if (!isDraggingRef.current) return;
    const delta = e.clientX - lastXRef.current;
    velocityRef.current = delta;
    lastXRef.current = e.clientX;
    applyPan(panXRef.current + delta);
  }, [applyPan]);

  const onMouseUp = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
    rafRef.current = requestAnimationFrame(inertiaLoop);
  }, [inertiaLoop]);

  // Touch handlers
  const onTouchStart = useCallback((e) => {
    isDraggingRef.current = true;
    lastXRef.current = e.touches[0].clientX;
    velocityRef.current = 0;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!hintDismissed) dismissHint();
  }, [hintDismissed, dismissHint]);

  const onTouchMove = useCallback((e) => {
    if (!isDraggingRef.current) return;
    const delta = e.touches[0].clientX - lastXRef.current;
    velocityRef.current = delta;
    lastXRef.current = e.touches[0].clientX;
    applyPan(panXRef.current + delta);
  }, [applyPan]);

  const onTouchEnd = useCallback(() => {
    isDraggingRef.current = false;
    rafRef.current = requestAnimationFrame(inertiaLoop);
  }, [inertiaLoop]);

  // Wheel handler
  const onWheel = useCallback((e) => {
    e.preventDefault();
    const delta = -(e.deltaY || e.deltaX) * 1.5;
    velocityRef.current = delta * 0.3;
    applyPan(panXRef.current + delta);
    if (!hintDismissed) dismissHint();
  }, [applyPan, hintDismissed, dismissHint]);

  // Keyboard handler
  const onKeyDown = useCallback((e) => {
    if (!rooms || rooms.length === 0) return;
    const vw = window.innerWidth;
    const jump = (NET_ROOM_VW * vw) / 100;
    if (e.key === 'ArrowRight') applyPan(panXRef.current - jump);
    if (e.key === 'ArrowLeft') applyPan(panXRef.current + jump);
  }, [applyPan, rooms]);

  // Cursor tracking
  useEffect(() => {
    const cursor = document.getElementById('panoCursor');
    if (!cursor) return;
    const move = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Attach/detach listeners
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onMouseDown, onMouseMove, onMouseUp, onTouchStart, onTouchMove, onTouchEnd, onWheel, onKeyDown]);

  // Empty state
  if (!rooms || rooms.length === 0) {
    return (
      <div className="pano-empty">
        <div className="pano-empty-inner">
          <div className="pano-empty-icon">⟳</div>
          <p className="pano-empty-text">Panorama walkthrough coming soon for this property</p>
        </div>
      </div>
    );
  }

  const room = rooms[displayedZone] || rooms[0];
  // Split label by space for line break on larger display names
  const labelLines = room.label.split(' ');

  return (
    <div className="pano-wrapper" ref={containerRef} tabIndex={0}>
      {/* Top accent line */}
      <div className="pano-top-line" />

      {/* Top dark gradient overlay */}
      <div className="pano-top-overlay" />

      {/* Bottom dark gradient overlay */}
      <div className="pano-bottom-overlay" />

      {/* Vignette */}
      <div className="pano-vignette" />

      {/* Custom cursor */}
      <div className={`pano-cursor ${isDragging ? 'dragging' : ''}`} id="panoCursor" />

      {/* Panorama strip */}
      <div className="pano-track" ref={panoRef} id="pano">
        {rooms.map((r, i) => (
          <div
            key={i}
            className="pano-room"
            style={{
              backgroundImage: `url(${r.imageUrl})`,
              marginLeft: i === 0 ? 0 : `-${OVERLAP_VW}vw`,
            }}
          >
            <div className="pano-room-cinematic" />
          </div>
        ))}
      </div>

      {/* Room label — bottom left */}
      <div className={`pano-label ${labelVisible ? 'visible' : 'hidden'}`}>
        <div className="pano-eyebrow">
          <span className="pano-eyebrow-line" />
          {String(displayedZone + 1).padStart(2, '0')} — {room.eyebrow}
        </div>
        <div className="pano-room-name">
          {labelLines.map((line, i) => (
            <span key={i} style={{ animationDelay: `${i * 60}ms` }}>{line}</span>
          ))}
        </div>
        {room.tags && room.tags.length > 0 && (
          <div className="pano-tags">
            {room.tags.map((tag, i) => (
              <span key={i} className="pano-tag" style={{ animationDelay: `${120 + i * 60}ms` }}>{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* Progress dots — bottom center */}
      <div className="pano-dots">
        {rooms.map((_, i) => (
          <div
            key={i}
            className={`pano-dot ${i === currentZone ? 'active' : ''}`}
            onClick={() => {
              const vw = window.innerWidth;
              applyPan(-i * (NET_ROOM_VW * vw) / 100);
            }}
          />
        ))}
      </div>

      {/* Room counter — bottom right */}
      <div className="pano-counter">
        {String(currentZone + 1).padStart(2, '0')} / {String(rooms.length).padStart(2, '0')}
      </div>

      {/* Drag hint */}
      {showHint && !hintDismissed && (
        <div className="pano-hint">
          <span className="pano-hint-arrows">← →</span>
          <span className="pano-hint-text">Drag to walk through</span>
        </div>
      )}
    </div>
  );
};

export default PanoramaWalkthrough;
