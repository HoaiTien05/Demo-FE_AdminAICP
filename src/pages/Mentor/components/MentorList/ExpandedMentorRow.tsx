import { Table } from 'antd';
import { ColumnsType } from 'antd/lib/table/interface';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { useGetMenteesMentor } from '@app/core/hooks';
import { MenteeColumns } from '@app/core/interface';
import { formatDate } from '@app/core/utils';
import './ExpandedMentorRow.scss';

type Props = {
  mentorId: string;
};

export const ExpandedRow: React.FC<Props> = ({ mentorId }) => {
  const { t } = useTranslation();
  const { data: menteeData, isLoading } = useGetMenteesMentor(mentorId);

  const columnsExpand: ColumnsType<MenteeColumns> = [
    {
      title: t('MENTOR.MENTEE.FULLNAME'),
      dataIndex: 'fullName',
      width: 250,
    },
    {
      title: t('MENTOR.MENTEE.EMAIL'),
      dataIndex: 'email',
      width: 250,
    },
    {
      title: t('MENTOR.MENTEE.INTERVIEW_TIME'),
      width: 250,
      render(_, record) {
        return <>{formatDate(record.scheduledAt, 'YYYY/MM/DD HH:mm')}</>;
      },
    },
  ];

  return (
    <Table
      id='expanded-table-custom'
      pagination={false}
      columns={columnsExpand}
      dataSource={menteeData?.data}
      loading={isLoading}
    />
  );
};
