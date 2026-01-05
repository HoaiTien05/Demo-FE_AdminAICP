import { Alert, Card, Col, Row, Spin } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import CourseDetailInfoCard from './CourseDetailInfoCard';
import { useGetCourseDetailById } from '@app/core/hooks/useCourse';

interface HTMLContentProps {
  content: string;
  className?: string;
}

const HTMLContent: FC<HTMLContentProps> = ({ content, className }) => {
  return <div className={className} dangerouslySetInnerHTML={{ __html: content }} />;
};

const CourseDetailView: FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const receivedState = location.state;

  const { data: courseData, isLoading, isError } = useGetCourseDetailById(receivedState.courseId);

  if (isLoading) {
    return (
      <div className='flex justify-center items-center min-h-[400px]'>
        <Spin size='large' />
      </div>
    );
  }

  if (isError || !courseData) {
    return (
      <div className='flex justify-center items-center h-screen px-2 xs:px-3 sm:px-4'>
        <Alert message={t('COURSE.ERROR_LOADING_DETAIL')} type='error' showIcon />
      </div>
    );
  }

  const overviewItems: string[] = [
    courseData.overview ?? '',
    ...(courseData.applicableObjects
      ? [`${t('COURSE.TARGET_AUDIENCE')}: ${courseData.applicableObjects}`]
      : []),
  ];

  const courseSections = [
    {
      title: t('COURSE.DESCRIPTION'),
      content: courseData.description,
      contentClassName:
        'text-sm sm:text-base prose prose-sm sm:prose-base max-w-none [&>p]:mb-2 sm:[&>p]:mb-3 [&>ul]:ml-3 sm:[&>ul]:ml-4 [&>ul]:list-disc [&>li]:mb-1 sm:[&>li]:mb-2 [&>li]:text-gray-600 [&>strong]:text-gray-800',
    },
    {
      title: t('COURSE.INFORMATION'),
      content: courseData.courseInformation,
      contentClassName:
        "text-sm sm:text-base prose prose-sm sm:prose-base max-w-none [&>ul]:ml-3 sm:[&>ul]:ml-4 [&>ul]:list-disc [&>li]:mb-2 sm:[&>li]:mb-3 [&>li]:flex [&>li]:items-start [&>li]:space-x-2 sm:[&>li]:space-x-3 [&>li]:text-gray-600 [&>strong]:text-gray-800 [&>li:before]:content-['•'] [&>li:before]:text-blue-500 [&>li:before]:font-bold [&>li:before]:mr-1 sm:[&>li:before]:mr-2",
    },
    {
      title: t('COURSE.CONTACT_INFORMATION'),
      content: courseData.contactInformation,
      contentClassName:
        "text-sm sm:text-base prose prose-sm sm:prose-base max-w-none [&>ul]:ml-3 sm:[&>ul]:ml-4 [&>ul]:list-disc [&>li]:mb-2 sm:[&>li]:mb-3 [&>li]:flex [&>li]:items-start [&>li]:space-x-2 sm:[&>li]:space-x-3 [&>li]:text-gray-600 [&>strong]:text-gray-800 [&>li:before]:content-['•'] [&>li:before]:text-green-500 [&>li:before]:font-bold [&>li:before]:mr-1 sm:[&>li:before]:mr-2 [&_a]:text-blue-600 [&_a]:hover:text-blue-800 [&_a]:underline [&_a]:break-words",
    },
  ];

  return (
    <div
      className='min-h-screen p-2 xs:p-3 xsM:p-4 sm:p-5 md:p-6 lg:pt-0 lg:pl-8 lg:pb-8 lg:pr-8'
      id='course-detail'
    >
      <div className='mx-auto space-y-8'>
        <div>
          <h1 className='text-2xl font-bold text-orange-500'>{courseData.title}</h1>
        </div>
        <div className='bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 space-y-6'>
          <Row className='items-stretch' gutter={[16, 16]}>
            <Col
              xs={24}
              sm={24}
              md={24}
              lg={24}
              xl={16}
              className='rounded-xl overflow-hidden h-fit'
            >
              <img
                src={courseData.linkImage}
                alt='Course'
                className='w-full xs:h-fit sm:h-fit md:h-[22rem] xs:!object-contain sm:!object-fill md:!object-cover rounded-xl'
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={8} className='flex flex-col'>
              <Card className='shadow-none border-none bg-[#FFE9E14F] rounded-2xl h-full p-2 sm:p-4 lg:p-6 flex flex-col'>
                <h3 className='text-lg sm:text-xl font-extrabold text-black mb-4'>
                  {t('COURSE.OVERVIEW')}
                </h3>
                <ul className='ml-6 flex flex-col gap-4'>
                  {overviewItems.map((item, index) => (
                    <li key={index}>
                      <HTMLContent
                        content={item}
                        className='text-black prose prose-sm sm:prose-base max-w-none flex-1'
                      />
                    </li>
                  ))}
                </ul>
              </Card>
            </Col>
          </Row>
          {courseSections.map((section, index) => (
            <CourseDetailInfoCard
              key={index}
              title={section.title}
              content={section.content}
              HTMLContent={HTMLContent}
              contentClassName={section.contentClassName}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseDetailView;
