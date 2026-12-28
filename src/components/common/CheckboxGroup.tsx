'use client';

const weekdays = ['월', '화', '수', '목', '금', '토', '일'];

export function CheckboxGroup({ selected, onChange }: { selected: string[]; onChange: (values: string[]) => void }) {
  return <div className="weekday-group" role="group" aria-label="수업요일">
    {weekdays.map(day => <label key={day}><input type="checkbox" checked={selected.includes(day)} onChange={event => onChange(event.target.checked ? [...selected, day] : selected.filter(value => value !== day))} /><span>{day}</span></label>)}
  </div>;
}
