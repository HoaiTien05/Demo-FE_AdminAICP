import { Checkbox, Spin } from 'antd';
import React from 'react';

import { useGetAspects } from '@app/core/hooks';
import { Aspect } from '@app/core/interface';

interface AspectsCheckboxProps {
  value?: string[];
  onChange?: (value: string[]) => void;
}

export const AspectsCheckbox: React.FC<AspectsCheckboxProps> = ({ value = [], onChange }) => {
  const { data, isLoading } = useGetAspects();

  const handleChange = (checkedValues: any) => {
    onChange?.(checkedValues);
  };

  if (isLoading) {
    return <Spin />;
  }

  const list: Aspect[] = data ?? [];

  return (
    <Checkbox.Group value={value} onChange={handleChange} style={{ width: '100%' }}>
      <div
        className='
          grid 
          grid-cols-1 
          gap-3 
          sm:grid-cols-2    
          md:grid-cols-2   
        '
      >
        {list.map((item) => (
          <div key={item.id} className='flex items-start'>
            <Checkbox value={item.id}>
              {item.represent} — {item.name}
            </Checkbox>
          </div>
        ))}
      </div>
    </Checkbox.Group>
  );
};
