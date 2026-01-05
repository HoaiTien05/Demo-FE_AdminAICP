import { Card, Tag } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';

import { CourseStatusType, HTML_REGEX, NAVIGATE_URL } from '@app/core/constants';

interface CourseItemCardProps {
  id: string;
  linkImage: string;
  title: string;
  description: string;
  isActive: boolean;
  onLinkClick?: () => void;
}

const CourseItemCard: React.FC<CourseItemCardProps> = ({
  id,
  linkImage,
  title,
  description,
  isActive,
  onLinkClick,
}) => {
  const status = isActive ? CourseStatusType.PUBLIC : CourseStatusType.PRIVATE;

  return (
    <Card
      extra={
        <button className='text-black font-bold text-lg hover:text-gray-700 bg-transparent border-none cursor-pointer'>
          ...
        </button>
      }
      className='shadow-lg [&_.ant-card-head]:border-none [&_.ant-card-body]:pt-[2px] [&_.ant-card-body]:pr-6 [&_.ant-card-body]:pb-6 [&_.ant-card-body]:pl-6'
    >
      <div className='w-full'>
        <img src={linkImage} alt={`atl-${title}`} className='w-full h-48 object-fill rounded-lg' />
      </div>
      <div className='w-full'>
        <Link to={NAVIGATE_URL.COURSE_DETAIL} state={{ courseId: id }} className='!text-[#FE7743]'>
          <h3 className='font-bold text-base leading-tight mt-2 cursor-pointer' title={title}>
            {title}
          </h3>
        </Link>
      </div>
      <div
        className='w-full text-gray-600 text-sm leading-relaxed overflow-hidden mt-2 h-12'
        dangerouslySetInnerHTML={{ __html: description }}
        title={description.replace(HTML_REGEX, '')}
      />
      <div>
        <Tag
          className={`
      self-start mt-2 text-white rounded-full 
      px-5 py-2 text-base font-medium leading-6
      ${isActive ? 'bg-[#269900]' : 'bg-[#5D6679]'}
    `}
        >
          {status}
        </Tag>
      </div>
    </Card>
  );
};

export default CourseItemCard;
