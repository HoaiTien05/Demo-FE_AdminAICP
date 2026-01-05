import { Select, Spin } from 'antd';
import React from 'react';

import { useGetDomainNames } from '@app/core/hooks';
import { Domain } from '@app/core/interface';

const { Option } = Select;

interface DomainSelectProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const DomainSelect: React.FC<DomainSelectProps> = ({
  value,
  onChange,
  placeholder = null,
  disabled = false,
}) => {
  const { data: domains, isLoading } = useGetDomainNames();

  if (isLoading) {
    return <Spin />;
  }

  return (
    <Select value={value} onChange={onChange} placeholder={placeholder} disabled={disabled}>
      {domains?.map((domain: Domain) => (
        <Option key={domain.id} value={domain.id}>
          {domain.name}
        </Option>
      ))}
    </Select>
  );
};
