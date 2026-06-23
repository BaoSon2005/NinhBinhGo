import { useMemo, useState } from 'react';

const interests = ['Thiên nhiên', 'Tâm linh', 'Khám phá hang động', 'Ẩm thực địa phương'];

export function useItineraryDraft() {
  const [days, setDays] = useState(2);
  const [transport, setTransport] = useState('Xe máy');
  const [pace, setPace] = useState('Cân bằng');
  const [selectedInterests, setSelectedInterests] = useState(['Thiên nhiên', 'Khám phá hang động']);
  const [budget, setBudget] = useState('Tiêu chuẩn');

  const toggleInterest = (interest) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  };

  const draft = useMemo(
    () => ({
      days,
      transport,
      pace,
      interests: selectedInterests,
      budget,
      destination: 'Ninh Bình',
    }),
    [budget, days, pace, selectedInterests, transport],
  );

  return {
    budget,
    days,
    draft,
    interests,
    pace,
    selectedInterests,
    setBudget,
    setDays: (value) => setDays(Math.max(1, Math.min(7, value))),
    setPace,
    setTransport,
    toggleInterest,
    transport,
  };
}
