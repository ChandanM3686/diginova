'use client';
import { useEffect, useRef, useState } from 'react';
const START = ['Get more enquiries and calls', 'Look professional and trusted', 'Rank on Google and AI search', 'Answer customers 24/7 with AI', 'Book appointments automatically', 'Sell products or services online'];
const KEY = 'priorities';
/* Drag to reorder (mouse, touch and keyboard). The order is added to the enquiry. */
export default function Priorities() {
  const [list, setList] = useState(START);
  const [drag, setDrag] = useState(null);
  const ul = useRef(null);
  useEffect(() => { try { const s = JSON.parse(sessionStorage.getItem(KEY)); if (Array.isArray(s) && s.length === START.length && s.every((x) => START.includes(x))) setList(s); } catch (e) {} }, []);
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }, [list]);
  const move = (from, to) => { if (to < 0 || to >= list.length || from === to) return; const n = [...list]; const [x] = n.splice(from, 1); n.splice(to, 0, x); setList(n); };
  const down = (e, i) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId); setDrag({ i, y: e.clientY, dy: 0 });
  };
  const moveP = (e) => {
    if (!drag) return;
    const items = [...ul.current.children], h = items[drag.i].offsetHeight + 8;
    let dy = e.clientY - drag.y, i = drag.i;
    if (dy > h * 0.6 && i < list.length - 1) { move(i, i + 1); setDrag({ i: i + 1, y: drag.y + h, dy: dy - h }); return; }
    if (dy < -h * 0.6 && i > 0) { move(i, i - 1); setDrag({ i: i - 1, y: drag.y - h, dy: dy + h }); return; }
    setDrag({ ...drag, dy });
  };
  const up = () => setDrag(null);
  return (
    <div className="prio">
      <ol ref={ul} className="prio-list" onPointerMove={moveP} onPointerUp={up} onPointerCancel={up}>
        {list.map((t, i) => (
          <li key={t} className={'prio-item' + (drag?.i === i ? ' dragging' : '')} style={drag?.i === i ? { transform: `translateY(${drag.dy}px) scale(1.03)` } : undefined}>
            <span className="prio-grip" onPointerDown={(e) => down(e, i)} aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="5" cy="3" r="1.6"/><circle cx="11" cy="3" r="1.6"/><circle cx="5" cy="8" r="1.6"/><circle cx="11" cy="8" r="1.6"/><circle cx="5" cy="13" r="1.6"/><circle cx="11" cy="13" r="1.6"/></svg></span>
            <b className="prio-n">{i + 1}</b>
            <span className="prio-t" onPointerDown={(e) => down(e, i)}>{t}</span>
            <span className="prio-btns">
              <button type="button" aria-label={`Move "${t}" up`} disabled={i === 0} onClick={() => move(i, i - 1)}>&#8593;</button>
              <button type="button" aria-label={`Move "${t}" down`} disabled={i === list.length - 1} onClick={() => move(i, i + 1)}>&#8595;</button>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
