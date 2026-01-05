import { Button, Input, Select, Skeleton, Tag, Pagination, Typography, Row, Col } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from 'use-debounce';

import CourseItemCard from './CourseItemCard';
import { EmptyData } from '@app/core/components/molecules';
import { NAVIGATE_URL } from '@app/core/constants';
import { useGetDomainNames } from '@app/core/hooks';
import { useSearchCourse } from '@app/core/hooks/useCourse';
import { CourseItem } from '@app/core/interface/course.interface';

const { Option } = Select;

const PAGE_SIZE_OPTIONS = [6, 12, 24, 32];

interface FilterState {
  searchText: string;
  domainFilter: string[];
  statusFilter: boolean[];
  pagination: {
    page: number;
    take: number;
  };
}

const CourseListView: React.FC = () => {
  const { t } = useTranslation();
  const { data: domainNames } = useGetDomainNames();
  const navigate = useNavigate();

  const [filters, setFilters] = useState<FilterState>({
    searchText: '',
    domainFilter: [],
    statusFilter: [],
    pagination: { page: 1, take: 6 },
  });

  const [debouncedSearch] = useDebounce(filters.searchText, 500);
  const [onlyStatus] = filters.statusFilter;

  const apiParams = {
    search: debouncedSearch,
    page: filters.pagination.page,
    take: filters.pagination.take,
    status: filters.statusFilter.length === 1 ? onlyStatus : null,
    domains: filters.domainFilter.length > 0 ? filters.domainFilter : null,
  };

  const { data: apiResponse, isFetching, refetch } = useSearchCourse(apiParams);
  const items: CourseItem[] = apiResponse?.data || [];
  const meta = apiResponse?.meta || {
    itemCount: 0,
    page: filters.pagination.page,
    take: filters.pagination.take,
    pageCount: 1,
  };

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    refetch();
  }, [
    debouncedSearch,
    filters.domainFilter,
    filters.statusFilter,
    filters.pagination.page,
    filters.pagination.take,
    refetch,
  ]);
  useEffect(() => {
    setFilters((prev) => {
      if (prev.pagination.page !== 1) {
        return { ...prev, pagination: { ...prev.pagination, page: 1 } };
      }
      return prev;
    });
  }, [debouncedSearch, filters.domainFilter, filters.statusFilter]);

  const handlePageChange = (page: number, pageSize?: number) => {
    setFilters((prev) => ({
      ...prev,
      pagination: { page, take: pageSize || prev.pagination.take },
    }));
  };

  return (
    <div className='p-6 space-y-6'>
      <h2 className='text-2xl font-bold'>{t<string>('COURSE.LIST')}</h2>
      <Row className='justify-between' gutter={[16, 16]}>
        <Col xs={24} sm={24} md={24} lg={10} className='flex items-center'>
          <Typography.Text color='default' className='w-[10rem] text-gray-700'>
            {t('COURSE.TOTAL')} {meta.itemCount}
          </Typography.Text>
          <Input.Search
            placeholder={t<string>('BUTTON.SEARCH')}
            value={filters.searchText}
            onChange={(e) => updateFilter('searchText', e.target.value)}
            allowClear
          />
        </Col>
        <Col
          xs={24}
          sm={24}
          md={24}
          lg={14}
          className='flex w-full items-center lg:justify-end gap-3'
        >
          <Select
            mode='multiple'
            placeholder={t<string>('DROPDOWN.DOMAIN')}
            className='w-[12rem]'
            value={filters.domainFilter}
            onChange={(value) => updateFilter('domainFilter', value)}
            allowClear
            maxTagCount='responsive'
          >
            {domainNames?.map((d) => (
              <Option key={d.id} value={d.id}>
                {d.name}
              </Option>
            ))}
          </Select>

          <Select
            placeholder={t<string>('DROPDOWN.STATUS')}
            className='w-[12rem]'
            value={filters.statusFilter}
            mode='multiple'
            onChange={(value: boolean[]) => updateFilter('statusFilter', value)}
            allowClear
          >
            <Option value={true}>{t('COURSE.PUBLIC_STATUS')}</Option>
            <Option value={false}>{t('COURSE.PRIVATE_STATUS')}</Option>
          </Select>

          <Button
            type='primary'
            className='bg-[#fe7743] border-[#fe7743]'
            onClick={() => {
              navigate(NAVIGATE_URL.CREATE_COURSE);
            }}
          >
            {t('COURSE.CREATED')}
          </Button>
        </Col>
      </Row>
      {isFetching ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {Array.from({ length: filters.pagination.take }).map((_, idx) => (
            <Skeleton key={idx} active avatar={{ shape: 'square', size: 180 }} />
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyData content={t<string>('COURSE.NO_DATA_MATCH')} />
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {items.map((c) => (
            <CourseItemCard
              key={c.id}
              id={c.id}
              linkImage={c.linkImage}
              title={c.title}
              description={c.description}
              isActive={c.isActive}
            />
          ))}
        </div>
      )}

      <div className='flex justify-end pt-6'>
        <Pagination
          current={meta.page}
          pageSize={filters.pagination.take}
          total={meta.itemCount}
          showSizeChanger
          pageSizeOptions={PAGE_SIZE_OPTIONS.map(String)}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default CourseListView;
