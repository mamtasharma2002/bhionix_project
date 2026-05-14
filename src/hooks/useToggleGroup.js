import { useMemo, useState } from 'react';

export function useToggleGroup(items, defaultItem = 'All') {
  const [activeItem, setActiveItem] = useState(defaultItem);

  const options = useMemo(() => items, [items]);

  function toggleItem(item) {
    if (item === activeItem && item !== defaultItem) {
      setActiveItem(defaultItem);
      return;
    }

    setActiveItem(item);
  }

  return { activeItem, options, toggleItem };
}
