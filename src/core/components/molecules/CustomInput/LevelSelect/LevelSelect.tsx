import { Select, Tag } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { SFIALevel } from '@app/core/constants';
import type { CSSProperties, ReactNode } from 'react';

const { Option } = Select;

interface LevelSelectProps {
  value?: SFIALevel[];
  onChange?: (value: SFIALevel[]) => void;
  placeholder?: string;
}

interface TagRenderProps {
  label: ReactNode;
  value: string;
  disabled?: boolean;
  closable?: boolean;
  onClose?: () => void;
  style?: CSSProperties;
}

export const LevelSelect: React.FC<LevelSelectProps> = ({
  value = [],
  onChange,
  placeholder = null,
}) => {
  const { t } = useTranslation();

  const getLabel = (level: SFIALevel) => {
    switch (level) {
      case SFIALevel.LEVEL_1_AWARENESS:
        return t('COURSE.SFIA.LEVEL_1'); // "Level 1"
      case SFIALevel.LEVEL_2_FOUNDATION:
        return t('COURSE.SFIA.LEVEL_2'); // "Level 2"
      case SFIALevel.LEVEL_3_APPLICATION:
        return t('COURSE.SFIA.LEVEL_3');
      case SFIALevel.LEVEL_4_INTEGRATION:
        return t('COURSE.SFIA.LEVEL_4');
      case SFIALevel.LEVEL_5_INNOVATION:
        return t('COURSE.SFIA.LEVEL_5');
      case SFIALevel.LEVEL_6_LEADERSHIP:
        return t('COURSE.SFIA.LEVEL_6');
      case SFIALevel.LEVEL_7_MASTERY:
        return t('COURSE.SFIA.LEVEL_7');
    }
  };

  return (
    <Select<SFIALevel[]>
      mode='multiple'
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      optionLabelProp='label'
      tagRender={tagRender}
    >
      {Object.values(SFIALevel).map((level) => (
        <Option key={level} value={level} label={getLabel(level)}>
          {getLabel(level)}
        </Option>
      ))}
    </Select>
  );
};

const tagRender = (props: TagRenderProps) => {
  const { label, closable, onClose } = props;

  return (
    <Tag closable={closable} onClose={onClose} style={{ marginRight: 3 }}>
      {label}
    </Tag>
  );
};
