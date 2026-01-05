import { Select } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { CourseTypes } from '@app/core/constants';

const { Option } = Select;

interface CourseTypeSelectProps {
  value?: CourseTypes;
  onChange?: (value: CourseTypes) => void;
  placeholder?: string;
}

export const CourseTypeSelect: React.FC<CourseTypeSelectProps> = ({
  value,
  onChange,
  placeholder = null,
}) => {
  const { t } = useTranslation();
  return (
    <Select<CourseTypes> value={value} onChange={onChange} placeholder={placeholder}>
      {Object.values(CourseTypes).map((type) => (
        <Option key={type} value={type}>
          {(() => {
            switch (type) {
              case CourseTypes.ONLINE:
                return t('COURSE.TYPES.ONLINE');
              case CourseTypes.OFFLINE:
                return t('COURSE.TYPES.OFFLINE');
              case CourseTypes.ONLINE_OFFLINE:
                return t('COURSE.TYPES.HYBRID');
            }
          })()}
        </Option>
      ))}
    </Select>
  );
};
